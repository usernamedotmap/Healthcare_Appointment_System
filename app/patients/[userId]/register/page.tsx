import RegisterForm from "@/components/forms/RegisterForm";
import { getUser, getPatient } from "@/lib/actions/patient.actions";
import Image from "next/image";
import {redirect} from 'next/navigation'
import React from "react";
import * as Sentry from '@sentry/nextjs';

// export const dynamic = 'force-dynamic';

const Register = async ({ params }: SearchParamProps) => {
  const awaitedParams = await params;
  const { userId } = awaitedParams;
  console.log("userId", userId);
  const user = await getUser(userId); 
  const patient = await getPatient(userId);

  if (patient) redirect(`/patients/${userId}/new-appointment`);


//   Sentry.addBreadcrumb({
//     category: 'user',add
//     message: `User registered ${user.name}`,
//     level: "info"
//   });

// Sentry.setTag("user_register_view", user.name);

// Sentry.captureMessage(`User registered: ${user.name}`);


  // const transactions = Sentry.startTransaction({
  //   op: "user.view",
  //   name: "User Registration Page View",
  // });

  // transaction.setTag("userId", user.name);

  return (
     <div className="flex h-screen max-h-screen">
            <section className="remove-scrollbar container">
              <div className="sub-container max-w-[860px] flex-1 flex-col">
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

                <RegisterForm user={user}/>
    
                  <p className="copyright py-12">© 2025 HealthCliff</p>
              
                  
              </div>
            </section>
    
            <Image src="/assets/mahal.png" alt="Side Image" height={1000} width={1000} className="side-img max-w-[50%]" />
          </div>
  );
};

export default Register;
