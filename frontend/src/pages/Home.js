export default function Home() {
    return (
      <div>
        <h1 className="text-4xl font-bold mb-4">Welcome Patient</h1>

        <p className="text-white/90 mb-6">This is your healthcare system.</p>

        <div className="space-y-3">
          <a href="/doctors" className="btn-glass inline-block">View Doctors</a><br />
          <a href="/book" className="btn-glass inline-block">Book Appointment</a><br />
          <a href="/myappointments" className="btn-glass inline-block">My Appointments</a>
        </div>
      </div>
    );
  }
  