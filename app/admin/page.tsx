import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import StatCard from '@/components/StatCard';
import { CalendarOff, CalendarRange, ClipboardClock } from 'lucide-react';
import { getRecentAppointmentList } from '@/lib/actions/appointment.actions';
import {DataTable} from '@/components/DataTables';
import {columns} from '@/components/tables/column';






const Admin = async () => {

    const appointments = await getRecentAppointmentList()
  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-14">
        <header className="admin-header">
            <Link href="/" className="cursor-pointer">
                <Image 
                src="/assets/logo.png"
                alt="logo"
                height ={33}
                width={50}
                className="rounded-sm border bg-cover"
                />
            </Link>

            <p className='text-16-semibold'>Admin Dashboard</p>
            </header>

            <main className="admin-main">
                <section className="w-full space-y-4">
                    <h1 className='header'>Anchor 🥰</h1>
                    <p className="text-dark-700 ">Manage ur new appointments slow pokes.</p>
                </section>

                <section className="admin-stat">
                    <StatCard 
                    type="appointments"
                    count={appointments?.scheduledCount || 0}
                    label="Scheduled Appointments"
                    icon={CalendarRange}
                    />
                    <StatCard 
                    type="pending"
                    count={appointments?.pendingCount || 0}
                    label="Pending Appointments"
                    icon={ClipboardClock}
                    />
                    <StatCard 
                    type="cancelled"
                    count={appointments?.cancelledCount || 0}
                    label="Cancelled Appointments"
                    icon={CalendarOff}
                    />
                </section>

                <DataTable columns={columns} data={appointments.documents} />
            </main>
    </div>


    )
}




export default Admin;