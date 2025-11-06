import { Briefcase, Code, User } from "lucide-react";


export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
        {" "}
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About<span  className="text-primary"> Me</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Passionate AI-driven & Full Stack Developer</h3>
                    <p className="text-muted-foreground">
                        "I possess strong technical skills in Python, SQL, React and Java
                        with practical experience in AI and Machine Learning.
                        I have contributed to multiple real-time projects and 
                        completed two technical internships focused on web 
                        applications and database integration."

                    </p>
                    <p className="text-muted-foreground">
                        "I'm paasionate about creating elegant solutions to complex 
                        problem, and I'm constantly learning new technologies and 
                        techniques to stay at the forefront of the ever-evolving 
                        web landscape."
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            {" "}
                            Get In Touch
                        </a>
                        <a href="https://drive.google.com/file/d/1TyGD0oLWlEjCBM4Ita7j6Qpyq3KzWuPF/view?usp=drive_link" 
                        className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            Download CV
                        </a>

                    </div>

                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-3 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Web Development</h4>
                                <p className="text-muted-foreground">
                                    Create responsive and dynamic web applications with 
                                    modern frameworks.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-3 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">AI & Machine Learning Development</h4>
                                <p className="text-muted-foreground">
                                    Skilled in developing and deploying intelligent systems,
                                    with practical experience in real-time AI projects.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-3 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Project Management</h4>
                                <p className="text-muted-foreground">
                                   Able to plan and execute projects using a structured workflow,
                                   track progress efficiently, and collaborate using 
                                   tools like GitHub to deliver results on time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    
    </section>
    );
   
}
