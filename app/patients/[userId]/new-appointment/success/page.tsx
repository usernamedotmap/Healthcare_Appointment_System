import React from "react";
import Link from "next/link";
import { CalendarCheck, CalendarCheck2 } from "lucide-react";
import Image from "next/image";
import { getAppointment } from "@/lib/actions/appointment.actions";
import { Doctors } from "@/constants";
import { formatDateTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import * as Sentry from '@sentry/nextjs';

const Success = async ({ params, searchParams }: SearchParamProps) => {
  const awaitedSearchParams = await searchParams;
  const checkParams = (awaitedSearchParams?.appointmentId as string) || "";
  const appointmentResponse = await getAppointment(checkParams);
  const appointment = appointmentResponse;
  const awaitedParams = await params;
  const { userId } = awaitedParams;
  const user = awaitedParams;

  

  const doctor = Doctors.find(
    (doc) => doc.name === appointment.primaryPhysician
  );

  
  //   Sentry.addBreadcrumb({
  //     category: 'user',
  //     message: `User appointment-success ${user.name}`,
  //     level: "info"
  //   });
  
  // Sentry.setTag("user_appointment-success_view", user.name);
  
  // Sentry.captureMessage(`User appointment-success: ${user.name}`);

  

  return (
    <div className="flex h-screen px-[5%]">
      <div className="success-img">
        <Link href="/">
          <Image
            src="/assets/logo.png"
            height={1000}
            width={1000}
            alt="logo"
            className="h-20 w-fit rounded-xl"
          />
        </Link>

        <section className="flex flex-col items-center ">
          <CalendarCheck className="h-10 w-10 text-green-500 animate-bounce" />

          <h2 className="header mb-6 max-w-[600px] text-center">
            Your <span className="text-green-500">Appointment request</span> has
            been successfully submitteed!😡
          </h2>
          <p>Just wait to confirm your appointment. u got it?</p>
        </section>

        <section className="request-details">
          <p>Requested appointment details:</p>
          <div className="flex items-center gap-6">
            <Image
              src={`/assets/mahal.png`}
              alt="doctor profile"
              width={100}
              height={100}
              className="size-8 rounded-xl"
            />
            <p className="whitespace-nowrap">Dr. {doctor?.name}</p>
          </div>
          <div className="flex gap-2">
            <CalendarCheck2 className="h-7 w-7 text-green-500" />
          <p>{formatDateTime(appointment.schedule).dateTime}</p>
          </div>
        </section>

        <Button variant="outline" className="shad-primary-btn" asChild>
          <Link href={`/patients/${userId}/new-appointment`}>
          New Appointment</Link>
        </Button>

        <p className="copyright">© 2025 HealthCliff</p>
      </div>
    </div>
  );
};

export default Success;
