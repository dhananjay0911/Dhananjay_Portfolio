import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "../hooks/use-toast";
import { useState } from "react";
import emailjs from "emailjs-com";

export const ContactSection =() =>{

    const {toast}=useToast();

    const [isSubmitting,setIsSubmitting]=useState(false);

    const [formData, setFormData]=useState({
        name:"",
        email:"",
        message:"",
    });

    const handleChange=(e)=>{
        setFormData({...formData, [e.target.name]: e.target.value});
    };


    


    
    const handleSubmit=(e) =>
    {
        e.preventDefault();
        setIsSubmitting(true);

        emailjs.send(
            "service_ecwab0f",
            "template_2iqoq8f",
            {
                name:formData.name,
                email:formData.email,
                message:formData.message
            },
            "2d9mt6qHQ6b6GMgU-"
        )


        setTimeout(()=>{
            toast({
                title:"Message Sent!",
                description: "Thank you for your message.I'll get back to you soon.",

            });
            setFormData({ name: "", email: "", message: "" });
            setIsSubmitting(false);
        },1500)


        
    };

    return (
    <section 
    id="contact"
    className="py-24 px-4 relative bg-secondary/30 ">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Get In <span className="text-primary"> Touch</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Have a project in mind or want to collaborate? Feel free to reach out.
                I'm always open to discussing new opportunities.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <h3 className="text-2xl font-semibold mb-6">
                        Contact Information
                    </h3>
                    <div className="space-y-6 justify-center">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Mail className="h-6 w-6 text-primary"/>
                            </div>
                            <div>
                                <h4 className="font-medium">Email</h4>
                                <a href="dhananjaybamhande@gmail.com"
                                className="text-muted-foreground hover:text-primary transition-colors"
                                >
                                    dhananjaybamhande@gmail.com
                                </a>
                            </div>
                        </div>

                        
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Phone className="h-6 w-6 text-primary"/>
                            </div>
                            <div>
                                <h4 className="font-medium"> Phone</h4>
                                <a href="tel:+91-7499421878"
                                className="text-muted-foreground hover:text-primary transition-colors"
                                >
                                      +91-7499421878
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <MapPin className="h-6 w-6 text-primary"/>
                            </div>
                            <div>
                                <h4 className="font-medium"> Location</h4>
                                <a 
                                className="text-muted-foreground hover:text-primary transition-colors"
                                >
                                    Pune, Maharashtra, India.
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8">
                        <h4> Connect With Me</h4>
                        <div className="flex space-x-4 justify-center">
                            <a href="https://www.linkedin.com/in/dhananjaybamhande">
                                <Linkedin/>   
                            </a>
                             <a href="https://www.instagram.com/d_h_a_n_u_0_9">
                                <Instagram/>   
                            </a>
                             <a href="https://github.com/dhananjay0911">
                                <Github/>   
                            </a>
                        </div>
                    </div>
                </div>
                <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                    <h3 className="text-2xl font-semibold mb-6"> Send a Message</h3>
                    <form className="space-y-6">
                        <div>
                            <lebel 
                                htmlFor="name"
                                className="block text-sm font-medium mb-2">
                                {" "}
                                 Name
                            </lebel>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                required 
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-primary"
                                placeholder="Write Your Name..."/>
                        </div>

                            <div>
                            <lebel 
                                htmlFor="email"
                                className="block text-sm font-medium mb-2">
                                {" "}
                                  Email
                            </lebel>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                required 
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-primary"
                                placeholder="john@gmail.com"/>
                        </div>

                            <div>
                            <lebel 
                                htmlFor="message"
                                className="block text-sm font-medium mb-2">
                                {" "}
                                  Message
                            </lebel>
                            <input 
                                type="text" 
                                id="message" 
                                name="message" 
                                required 
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-primary resize-none"
                                placeholder="Hello, I'd like to talk about..."/>
                        </div>
                        <button 
                        type="submit"
                        disabled={isSubmitting}
                        className={cn(
                            "cosmic-button w-full flex items-center justify-center gap-2"

                        )}>
                            {isSubmitting ? "Sending...":"Send Message"}
                            <Send size={16}/>
                        </button > 

                    </form>

                </div>
            </div>
        </div>   
    </section>
    );
};