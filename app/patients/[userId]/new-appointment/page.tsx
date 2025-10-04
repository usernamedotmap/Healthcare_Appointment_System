import Image from "next/image";
import * as Sentry from '@sentry/nextjs';
import AppointmentForm from "@/components/forms/AppointmentForm";
import Link from "next/link";
import { getPatient  } from "@/lib/actions/patient.actions";

export default async function  NewAppointment({ params}: SearchParamProps) {
  const awaitedParams = await params;
  const userId = awaitedParams.userId;
    const patient = await getPatient(userId);

//   Sentry.addBreadcrumb({
//     category: 'user',
//     message: `User new-appointment ${patient.name}`,
//     level: "info"
//   });

// Sentry.setTag("user_new-appointment_view", patient.name);

// Sentry.captureMessage(`User new-appointment: ${patient.name}`);

  return (
    <>
      <div className="flex h-screen max-h-screen">
        <section className="remove-scrollbar container my-auto">
          <div className="sub-container max-w-[496px]">
            <div className="flex mb-10 ">
            <Image
              src="/assets/logo.png"
              height={1000}
              width={1000}
              className="mb-12 h-10 w-fit border bg-cover"
              alt="logo"
            />

            <h1 className="ml-6 text-2xl font-bold ">Zazzy</h1>
            </div>

            <AppointmentForm userId={userId} type="create" patientId={patient.$id}  />

              <p className="copyright mt-10 py-12">© 2025 HealthCliff</p>
             
           
          </div>
        </section>

        <Image src="/assets/mahal.png" alt="Side Image" height={1000} width={1000} className="side-img max-w-[50%]" />
      </div>
    </>
  );
}
