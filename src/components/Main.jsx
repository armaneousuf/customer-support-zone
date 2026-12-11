import { use } from "react";
import DateIcon from "../assets/DateIcon";

export default function Main({ticketsPromise}) {
  const tickets = use(ticketsPromise)
  console.log(tickets)
  return (
    <>
      <div className="flex flex-col md:flex-row gap-5 mt-10">
        <p className="flex-1 py-12 md:py-25 text-center bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white text-2xl rounded">
          In-progress
          <span className="block mt-2 text-5xl">0</span>
        </p>
        <p className="flex-1 py-12 md:py-25 text-center text-2xl bg-linear-to-r from-[#3AB76D] to-[#00817A] text-white rounded">
          Resolved
          <span className="block mt-2 text-5xl">0</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 mt-10 border-2 border-red-300 p-4">
        <div>
          <h2 className="text-2xl mb-4">Customer Tickets</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="flex flex-col gap-3 p-5 rounded shadow-md">
              <div className="flex justify-between items-start gap-3">
                <h3 className="text-[18px]">
                  Login Issues - Can't Access Account
                </h3>
                <span className="bg-[#B9F8CF] text-[16px] px-5 rounded-full">
                  Open
                </span>
              </div>
              <p className="text-[#627382]">
                Customer is unable to log in to their account. They've tried
                resetting their password multiple times but still...
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
                <p>#1001</p>
                <p>HIGH PRIORITY</p>
                <p>name</p>
                <p className="flex items-center gap-2">
                  <DateIcon />
                  date goes here
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 p-5 rounded shadow-md">
              <div className="flex justify-between items-start gap-3">
                <h3 className="text-[18px]">
                  Login Issues - Can't Access Account
                </h3>
                <span className="bg-[#B9F8CF] text-[16px] px-5 rounded-full">
                  Open
                </span>
              </div>
              <p className="text-[#627382]">
                Customer is unable to log in to their account. They've tried
                resetting their password multiple times but still...
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
                <p>#1001</p>
                <p>HIGH PRIORITY</p>
                <p>name</p>
                <p className="flex items-center gap-2">
                  <DateIcon />
                  date goes here
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl">Task Status</h2>
            <p>Select a ticket to add to Task Status</p>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl">Resolved Task</h2>
            <p>No resolved tasks yet.</p>
          </div>
        </div>
      </div>
    </>
  );
}
