import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card } from "./ui/card";

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your message! I'll get back to you soon.");
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "gabepelletierwebsites@gmail.com",
      link: "mailto:gabepelletierwebsites@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "781-353-8668",
      link: "tel:+17813538668",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Massachusetts",
      link: "#",
    },
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how I can help bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">
                Feel free to reach out through any of these channels. I typically respond within
                24 hours.
              </p>
            </div>

            {contactInfo.map((item) => (
              <Card key={item.title} className="p-6 hover:shadow-lg transition-shadow">
                <a
                  href={item.link}
                  className="flex items-start space-x-4 group"
                  onClick={(e) => {
                    if (item.link === "#") e.preventDefault();
                  }}
                >
                  <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-sky-200 transition-colors">
                    <item.icon className="text-sky-400" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">{item.title}</div>
                    <div className="text-gray-600">{item.value}</div>
                  </div>
                </a>
              </Card>
            ))}

            {/* Social Links */}
            <div className="pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Follow Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/gabedoesecom/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-lg flex items-center justify-center hover:bg-sky-50 transition-colors border border-gray-200"
                >
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/174/174855.png" 
                    alt="Instagram" 
                    className="w-6 h-6"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Send Me a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="What's this about?"
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={6}
                  required
                  className="mt-2"
                />
              </div>

              <Button type="submit" size="lg" className="w-full md:w-auto bg-sky-400 hover:bg-sky-500">
                Send Message
                <Send className="ml-2" size={18} />
              </Button>
            </form>
          </Card>
        </div>

        {/* Availability Notice */}
        <div className="mt-12 bg-gradient-to-r from-sky-50 to-purple-50 rounded-2xl p-8 text-center border border-sky-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Currently Available</h3>
          <p className="text-gray-600">
            I'm currently accepting new projects and would love to hear about yours.
          </p>
        </div>
      </div>
    </div>
  );
}