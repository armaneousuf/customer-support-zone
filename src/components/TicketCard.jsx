import DateIcon from "../assets/DateIcon";
export default function TicketCard({ ticket }) {
  const { id, title, status, description, priority, customer, createdAt } =
    ticket;
  return (
    <div className="h-full">
      <div className="flex h-full flex-col gap-3 p-5 rounded shadow-md">
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-[18px] leading-snug">{title}</h3>
          <span className="shrink-0 self-start whitespace-nowrap bg-[#B9F8CF] text-sm px-3 py-0.5 rounded-full">
            {status}
          </span>
        </div>
        <p className="text-[#627382]">{description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
          <p>#{id}</p>
          <p>{priority}</p>
          <p>{customer}</p>
          <p className="flex items-center gap-2">
            <DateIcon />
            {createdAt}
          </p>
        </div>
      </div>
    </div>
  );
}
