export default function Main() {
  return (
    <div className="flex flex-col md:flex-row mt-10 border border-violet-700">
      <p className="flex-1 py-12 md:py-25 text-center bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white text-2xl">
        In-progress
        <span className="block mt-2 text-5xl">0</span>
      </p>
      <p className="flex-1 py-12 md:py-25 text-center text-2xl">
        Resolved
        <span className="block mt-2 text-5xl">0</span>
      </p>
    </div>
  );
}