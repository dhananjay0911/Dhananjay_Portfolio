import { ArrowRight, ExternalLink, Github } from "lucide-react";


const project=[


    {
        id:1,
        title:"Real-Time Location Map App",
        description:"A fully frontend-only real-time map application built with React and Leaflet.js, allowing users to input source and destination locations, swap them, use their current location, and display a dynamic route with distance and estimated time.",
        image:"/projects/Map.png",
        tags:["React.js","Leaflet.js","Bootstrap & CSS"],
        demoUrl:"https://map-three-psi.vercel.app/",
        githubUrl:"https://github.com/dhananjay0911/Map",
    },
    
        {
        id:2,
        title:"Travel-Booking-Website",
        description:"The Travel Booking System is a web application that allows users to book travel tickets, manage bookings, and view booking history.",
        image:"/projects/TravelBooking.png",
        tags:["React.js","Node.js","Express.js","MongoDB Atlas","GraphQL"],
        demoUrl:"https://travel-booking-system-xi.vercel.app/",
        githubUrl:"https://github.com/dhananjay0911/Travel-Booking-System",
    },

        {
        id:3,
        title:"Face-Recognition-Attendance-System",
        description:"A Face Recognition Attendance System using Python and OpenCV that automates attendance tracking by recognizing faces in real-time.",
        image:"/projects/face-recognition.jpg",
        tags:["Python","OpenCV","Machine Learning"],
        githubUrl:"https://github.com/dhananjay0911/Face_Recognition_Attendance",
    },

    {
        id:4,
        title:"Malicious-Link-Checker",
        description:"The Malicious Link Checker is a Python-based application that allows users to check whether a given URL is malicious or safe.",
        image:"/projects/malicious_link.avif",
        tags:["Python","VirusTotal API","CLI"],
        githubUrl:"https://github.com/dhananjay0911/Malicious_Link_Checker",
    },
        {
        id:5,
        title:"Quiz Game",
        description:"It allows users to take quizzes, view their results, and improve their knowledge interactively.",
        image:"/projects/QuizApp.png",
        tags:["React.js","Node.js","Express.js"],
        githubUrl:"https://github.com/dhananjay0911/Quiz-Game-App",
        demoUrl:"https://quiz-game-app-orcin.vercel.app/",

    },

    {
        id:6,
        title:"Weather-App",
        description:"A weather app using HTML, CSS, and JavaScript typically involves fetching weather data from a weather API and displaying it on a web page.",
        image:"/projects/WeatherApp.png",
        tags:["HTML","JavaScript","CSS"],
        githubUrl:"https://github.com/dhananjay0911/Weather-App-using-html-css-js",
        demoUrl:"https://weather-app-using-html-css-js-woad.vercel.app/",
    },

     {
        id:7,
        title:"To-Do-List-App",
        description:"Developed a lightweight task-management web app using HTML, CSS, and JavaScript with real-time UI updates.",
        image:"/projects/ToDoList.png",
        tags:["HTML","JavaScript","CSS"],
        githubUrl:"https://github.com/dhananjay0911/To-Do-List",
        demoUrl:"https://to-do-list-vert-beta.vercel.app/",
    },

     {
        id:8,
        title:"Traffic Sign Recognition System",
        description:"Implemented a Traffic Sign Recognition model that improves driver assistance by accurately detecting and classifying signs in live video.",
        image:"/projects/tf.jpg",
        tags:["Python","CNN","AI/ML"],
        githubUrl:"https://github.com/dhananjay0911/Traffic-Sign-Detection-System/blob/main/gtsrb-traffic-sign-recognition.ipynb",
        
    },

     {
        id:9,
        title:"Cracking-a-password-protected-PDF",
        description:"Implemented a consent-based PDF recovery assistant that automates testing of known/approved password lists to help users recover locked documents they legally own.",
        image:"/projects/pdf-password.avif",
        tags:["Python","tkinter","itertools"],
        githubUrl:"https://github.com/dhananjay0911/Cracking-a-password-protected-PDF/blob/main/PDF%20password-cracking.py",
        
    },
]


export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                {" "}
                Featured <span className="text-primary"> Projects</span>
            </h2> 
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Here are some of my projects. Each project was carefully 
                crafted with attention to detail, performance, and user experience.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {project.map((project,key) => (
                    <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"> 

                        <div className="h-48 overflow-hidden">
                            <img src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            </div>
                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) =>(
                                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">{tag}</span>
                                    ))}
                            </div>

                    <h3 className="text-xl font-semibold mb-1">
                        {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                        {project.description}
                    </p>
                    <div className="flex justify-between items-center">
                        <div className="flex space-x-3">
                            <a 
                                href={project.demoUrl}
                                target="_blank"
                                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            >
                                <ExternalLink size={20}/>
                            </a>
                            <a 
                                href={project.githubUrl}
                                target="_blank"
                                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            >
                                <Github size={20}/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
    <div className="text-center mt-12">
        <a className="cosmic-button w-fit flex items-center mx-auto gap-2"
        target="_blank"
        href="https://github.com/dhananjay0911">
            Chack My Github <ArrowRight size={16}/>
        </a>

    </div>
    </div>
    </section>
    );
};
