import Navbar from "./components/Navbar";
import Main from "./components/Main";
import "./App.css";
import { Suspense } from "react";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";

const fetchTickets = async () => {
  const res = await fetch("/ticketsData.json");
  return res.json();
};

const ticketsPromise = fetchTickets();

function App() {
  return (
    <main className="mx-auto w-full max-w-300 px-4">
      <Navbar />
      <Suspense fallback={<p>Data loading</p>}>
        <Main ticketsPromise={ticketsPromise} />
      </Suspense>
      <Footer />
      <ToastContainer position="top-right" autoClose={100} />
    </main>
  );
}

export default App;
