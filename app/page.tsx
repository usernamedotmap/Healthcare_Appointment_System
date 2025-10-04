import Image from "next/image";
import styles from "./page.module.css";
import { Button } from "@/components/ui/button";
import PatientForm from "@/components/forms/PatientForm";
import Link from "next/link";
import PassKeyModal from "@/components/PassKeyModal";

export default async function Home({searchParams}: SearchParamProps) {

  const awaitedSearchParams = await searchParams;
  const isAdmin = awaitedSearchParams?.admin === "true";
  return (
    <>
      <div className="flex h-screen max-h-screen">
        {isAdmin && <PassKeyModal />}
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

            <PatientForm />
        <div className="flex justify-between text-14-regular mt-10">
              <p className="justify-items-end mt-2 text-dark-600 xl:text-left">© 2025 HealthCliff</p>
               <Link href="/?admin=true" className="text-green-500">
               Admin
            </Link>
            </div>
          </div>
        </section>

        <Image src="/assets/mahal.png" alt="Appointment" height={1000} width={1000} className="side-img max-w-[50%] bg-bottom" />
      </div>
    </>
  );
}
