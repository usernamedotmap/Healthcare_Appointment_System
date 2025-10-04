"use server"

import { ID, Query } from "node-appwrite"
import { APPOINTMENT_ID, DATABASE_ID, databases, messaging } from "../appwrite.config"
import { formatDateTime, parseStringify } from "../utils"
import { Appointment } from "@/types/appwrite.types"
import { revalidatePath } from "next/cache"

export const createAppointmentSchema = async (appointments: CreateAppointmentParams) => {


    try {
        const newAppointment = await databases.createDocument(
            DATABASE_ID!,
            APPOINTMENT_ID!,
            ID.unique(),
            appointments
        );
        revalidatePath('/admin')
        return parseStringify(newAppointment);
    } catch (error) {
        console.log(error)
    }
}

export const getAppointment = async (appointmentId: string) => {
    try {
        const appointment = await databases.getDocument(
            DATABASE_ID!,
            APPOINTMENT_ID!,
            appointmentId
        )
        return parseStringify(appointment);
    } catch (error) {
        console.log(error)
    }
}

export const getRecentAppointmentList = async () => {
    try {
        const appointments = await databases.listDocuments(
            DATABASE_ID!,
            APPOINTMENT_ID!,
            [Query.orderDesc("$createdAt")]
        );

        const initialCounts = {
            scheduledCount: 0,
            pendingCount: 0,
            cancelledCount: 0,
        }

        const counts = (appointments.documents as Appointment[]).reduce((acc, appointment) => {
            const status = appointment.status?.toLowerCase();

            if (status === "scheduled") {
                acc.scheduledCount += 1;
            } else if ( status === "pending") {
                acc.pendingCount += 1;
            } else if (status === "cancelled") {
                acc.cancelledCount += 1;
            }
            return acc;
        }, initialCounts);

        const data = {
            totalCount: appointments.total,
            ...counts,
            documents: appointments.documents
        }
        console.log(
  (appointments.documents as Appointment[]).map((a) => a.status)
);

        return parseStringify(data);
    } catch (error) {
        console.log(error)
    }
}


export const updateAppointment = async ({appointmentId, userId, appointment, type }: UpdateAppointmentParams) => {


    try {
        const updatedAppointmnet = await databases.updateDocument(
            DATABASE_ID!,
            APPOINTMENT_ID!,
            appointmentId,
            appointment
        )

        if( !updatedAppointmnet) {
            throw new Error("Can't find appointment");
        }

        //SMS NOTIFCATION LOGIC HERE

        

        const smsMessage = `Hi this is me, ${type === 'schedule' ? `your app
        
        ointment has been scheduled ${formatDateTime(appointment.schedule!).dateTime}` : `Sorry 😋 to inform u, ur appointment has been canceel vcuz: ${appointment.cancelReason!}`}`
        await sendSMSNotification(userId, smsMessage);
        revalidatePath('/admin');
        return parseStringify(updatedAppointmnet);
    } catch (error) {
        console.log(error)  
    }
}

export const sendSMSNotification = async (userId: string, content: string) => {
    try {
        const message = await messaging.createSms(
            ID.unique(),
            content,
            [],
            [userId]
        )

        return parseStringify(message);
    } catch (error) {
        console.error(error);
    }
    
}