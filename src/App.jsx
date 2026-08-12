function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold tracking-wide"
          >
            Lakshya<span className="text-blue-500">.</span>
          </a>

          {/* Navigation */}
          <div className="hidden items-center gap-8 md:flex">

            <a
              href="#home"
              className="text-sm text-slate-300 transition hover:text-blue-400"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-sm text-slate-300 transition hover:text-blue-400"
            >
              About
            </a>

            <a
              href="#skills"
              className="text-sm text-slate-300 transition hover:text-blue-400"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="text-sm text-slate-300 transition hover:text-blue-400"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="text-sm text-slate-300 transition hover:text-blue-400"
            >
              Contact
            </a>

          </div>

          {/* Let's Talk Button */}
          <a
            href="#contact"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-500"
          >
            Let's Talk
          </a>

        </div>
      </nav>


      {/* ================= HERO ================= */}
      <section
        id="home"
        className="flex min-h-screen items-center justify-center px-6 pt-20"
      >
        <div className="mx-auto max-w-4xl text-center">

          <p className="mb-4 text-lg font-medium text-blue-400">
            Hello, I'm
          </p>

          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Lakshya Uniyal
          </h1>

          <h2 className="mb-6 text-2xl font-semibold text-slate-300 sm:text-3xl">
            Data Analytics & Web Development Enthusiast
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-slate-400">
            I enjoy building modern web applications and transforming
            data into meaningful insights through analytics and technology.
          </p>


          {/* Hero Buttons */}
          <div className="flex flex-col justify-center gap-4 sm:flex-row">

            {/* View Projects */}
            <a
              href="#projects"
              className="rounded-lg bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-500 hover:scale-105"
            >
              View My Projects
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="rounded-lg border border-slate-700 px-7 py-3 font-semibold text-slate-200 transition hover:border-blue-500 hover:text-blue-400 hover:scale-105"
            >
              Contact Me
            </a>

          </div>

        </div>
      </section>


      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="min-h-screen px-6 py-32"
      >
        <div className="mx-auto max-w-5xl">

          <p className="mb-3 text-blue-400">
            Get to know me
          </p>

          <h2 className="mb-6 text-4xl font-bold">
            About Me
          </h2>

          <p className="max-w-3xl text-lg leading-8 text-slate-400">
            I am a student interested in Data Analytics, Web Development,
            and modern technologies. I enjoy learning new technologies
            and building practical projects that solve real-world problems.
          </p>

        </div>
      </section>


      {/* ================= SKILLS ================= */}
      <section
        id="skills"
        className="min-h-screen bg-slate-900 px-6 py-32"
      >
        <div className="mx-auto max-w-5xl">

          <p className="mb-3 text-blue-400">
            What I work with
          </p>

          <h2 className="mb-10 text-4xl font-bold">
            Skills
          </h2>


          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <h3 className="text-xl font-semibold">
                Python
              </h3>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <h3 className="text-xl font-semibold">
                SQL
              </h3>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <h3 className="text-xl font-semibold">
                React
              </h3>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <h3 className="text-xl font-semibold">
                JavaScript
              </h3>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <h3 className="text-xl font-semibold">
                HTML & CSS
              </h3>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <h3 className="text-xl font-semibold">
                Data Analytics
              </h3>
            </div>

          </div>

        </div>
      </section>


      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        className="min-h-screen px-6 py-32"
      >
        <div className="mx-auto max-w-5xl">

          <p className="mb-3 text-blue-400">
            My work
          </p>

          <h2 className="mb-10 text-4xl font-bold">
            My Projects
          </h2>


          <div className="grid gap-6 md:grid-cols-2">

            {/* Project 1 */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500">

              <h3 className="mb-3 text-2xl font-semibold">
                Project 1
              </h3>

              <p className="mb-6 text-slate-400">
                Analyzed the Netflix Movies & TV Shows dataset using Python to identify content trends and generate business insights.

                • Cleaned and preprocessed the dataset using Pandas.
                • Performed Exploratory Data Analysis (EDA).
                • Created 15+ visualizations using Matplotlib and Seaborn.
                • Analyzed Movies vs TV Shows, genres, countries, directors, actors, ratings, and release year trends.
                • Generated summary reports and exported cleaned datasets as CSV files.

                Technologies: Python, Pandas, NumPy, Matplotlib, Seaborn, Git, GitHub
              </p>

              <a
                href="https://github.com/lakshyauniyal1/Netflix-Data-Analysis"
                className="inline-block rounded-lg bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-500"
              >
                View Project
              </a>

            </div>


            {/* Project 2 */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500">

              <h3 className="mb-3 text-2xl font-semibold">
                Project 2
              </h3>

              <p className="mb-6 text-slate-400">
                Project description will be added here.
              </p>

              <a
                href="#contact"
                className="inline-block rounded-lg bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-500"
              >
                View Project
              </a>

            </div>

          </div>

        </div>
      </section>


      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="min-h-screen bg-slate-900 px-6 py-32"
      >
        <div className="mx-auto max-w-3xl">

          <p className="mb-3 text-blue-400">
            Get in touch
          </p>

          <h2 className="mb-6 text-4xl font-bold">
            Contact Me
          </h2>

          <p className="mb-10 text-lg text-slate-400">
            Feel free to get in touch with me.
          </p>


          <div className="flex flex-col gap-4 sm:flex-row">

            {/* Email */}
            <a
              href="mailto:lakshyauniyal1@gmail.com"
              className="rounded-lg bg-blue-600 px-7 py-3 text-center font-semibold transition hover:bg-blue-500"
            >
              Send Email
            </a>


            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/lakshyauniyal1"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-7 py-3 text-center font-semibold transition hover:border-blue-500 hover:text-blue-400"
            >
              LinkedIn
            </a>


            {/* GitHub */}
            <a
              href="https://github.com/lakshyauniyal1"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-7 py-3 text-center font-semibold transition hover:border-blue-500 hover:text-blue-400"
            >
              GitHub
            </a>

          </div>

        </div>
      </section>


      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-800 px-6 py-8 text-center text-slate-500">

        <p>
          © 2026 Lakshya Uniyal. All rights reserved.
        </p>

      </footer>

    </div>
  )
}

export default App