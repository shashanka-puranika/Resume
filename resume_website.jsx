import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Camera } from "lucide-react";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold">Shashanka Puranika K</h1>
          <div className="space-x-6">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#experience" className="hover:text-blue-600">Experience</a>
            <a href="#education" className="hover:text-blue-600">Education</a>
            <a href="#projects" className="hover:text-blue-600">Projects</a>
            <a href="#skills" className="hover:text-blue-600">Skills</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-50 to-white" id="home">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Systems Biology | Photography | Coding
        </motion.h2>
        <p className="text-lg md:text-xl max-w-2xl text-center mb-6">
          PG Student in Systems Biology at Manipal University. Passionate about computational biology, photoacoustic spectroscopy, and blending science with creativity.
        </p>
        <Button asChild>
          <a href="#contact">Get in Touch</a>
        </Button>
      </section>

      {/* About */}
      <section id="about" className="py-20 max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p>
          I am a postgraduate student specializing in Systems Biology with a strong foundation in microbiology and biochemistry. My interests span computational drug design, molecular simulations, and emerging diagnostic technologies such as photoacoustic spectroscopy. Beyond science, I am a photographer and coder, actively exploring creative and technical intersections.
        </p>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold mb-6 max-w-4xl mx-auto">Experience</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-xl">Internship – Structure-based Drug Design</h3>
              <p className="text-gray-600">Manipal School of Life Sciences (2025)</p>
              <ul className="list-disc list-inside mt-2 text-gray-700">
                <li>Focused on SLC7A11 using CADD approaches.</li>
                <li>Worked with homology modeling, docking, and Linux-based automation.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-20 px-6">
        <h2 className="text-3xl font-bold mb-6 max-w-4xl mx-auto">Education</h2>
        <div className="max-w-4xl mx-auto space-y-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-xl">MSc Systems Biology</h3>
              <p className="text-gray-600">Manipal University (Expected 2026)</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-xl">BSc Microbiology & Biochemistry</h3>
              <p className="text-gray-600">Completed 2024</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold mb-6 max-w-4xl mx-auto">Projects</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-xl">Meta-analysis on Non-invasive Diagnostics</h3>
              <p className="text-gray-700">Focused on breast cancer diagnostics using photoacoustic imaging and spectroscopy.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-xl">Signalborn</h3>
              <p className="text-gray-700">22-episode sci-fi mystery animation project exploring AI ethics, identity, and memory.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6">
        <h2 className="text-3xl font-bold mb-6 max-w-4xl mx-auto">Skills</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 bg-white rounded-2xl shadow">Molecular Docking</div>
          <div className="p-4 bg-white rounded-2xl shadow">Molecular Dynamics (GROMACS)</div>
          <div className="p-4 bg-white rounded-2xl shadow">Photoacoustic Spectroscopy</div>
          <div className="p-4 bg-white rounded-2xl shadow">Linux Automation</div>
          <div className="p-4 bg-white rounded-2xl shadow">Photography & Editing</div>
          <div className="p-4 bg-white rounded-2xl shadow">Coding (Python, React)</div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold mb-6 max-w-4xl mx-auto">Contact</h2>
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-4">
          <p>Let’s connect! Reach out for collaborations in science, coding, or photography.</p>
          <div className="flex space-x-6">
            <a href="mailto:your.email@example.com"><Mail /></a>
            <a href="https://www.linkedin.com/in/shashanka-puranika-k" target="_blank"><Linkedin /></a>
            <a href="https://github.com/" target="_blank"><Github /></a>
            <a href="#" target="_blank"><Camera /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500">
        © {new Date().getFullYear()} Shashanka Puranika K. All rights reserved.
      </footer>
    </div>
  );
}
