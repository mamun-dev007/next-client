import Link from 'next/link';
import React from 'react';

const storyDetailsPage = async ({params}) => {
    const {id }= await params;
      const devStory = [
    {
      id: 1,
      Name: "Aysha Rahman",
      designation: "Senior Software Engineer",
      company: "Tech Solutions Ltd.",
      exproience: "8 years",
      Skill: "React, Next.js, Node.js, JavaScript, Tailwind CSS",
      story:
        "Aisha is a passionate developer who loves building beautiful web applications. She started coding during university and now leads a team of developers, focusing on Islamic educational apps.",
      image:
        "https://media.gettyimages.com/id/1429125771/photo/portrait-of-mature-indian-female-employee-in-office-indian-businesswoman-looking-at-camera.jpg?s=612x612&w=gi&k=20&c=9dkDWiKirlZ5rNTanpZuygOXpaMMrP8sJkCDEqvlvzA=",
    },
    {
      id: 2,
      Name: "Fatima Khan",
      designation: "UI/UX & Graphic Designer",
      company: "Creative Studio",
      exproience: "6 years",
      Skill: "Figma, Adobe XD, Photoshop, Illustrator, Branding",
      story:
        "Fatima combines creativity with Islamic art influences to design stunning visuals. She has worked on many projects for Muslim communities and charities.",
      image:
        "https://media.gettyimages.com/id/1429125771/photo/portrait-of-mature-indian-female-employee-in-office-indian-businesswoman-looking-at-camera.jpg?s=612x612&w=gi&k=20&c=9dkDWiKirlZ5rNTanpZuygOXpaMMrP8sJkCDEqvlvzA=",
    },
    {
      id: 3,
      Name: "Ahmed Ali",
      designation: "Full Stack Developer",
      company: "Global Tech Inc.",
      exproience: "10 years",
      Skill: "Python, Django, React, AWS, Machine Learning",
      story:
        "Ahmed is an experienced developer who mentors young Muslims in tech. He built several successful startups and believes in using technology for good causes.",
      image:
        "https://static.vecteezy.com/system/resources/previews/032/623/573/large_2x/a-professional-man-dressed-in-arabic-clothing-is-working-on-futuristic-interface-while-seated-at-his-home-office-desk-muslim-guy-manages-data-monitors-security-and-programs-ai-on-desktop-computer-photo.jpg",
    },
    {
      id: 4,
      Name: "Omar Hassan",
      designation: "Data Scientist",
      company: "Analytics Pro",
      exproience: "7 years",
      Skill: "Python, TensorFlow, SQL, Data Visualization, Statistics",
      story:
        "Omar loves turning data into insights. He has worked on projects helping non-profits and focuses on ethical AI in line with Islamic values.",
      image:
        "https://www.careers.jnj.com/media/nchdp5h2/jj_photo_man-sitting-at-desk-working-on-multiple-displays_shutterstock_1538502419.jpg",
    },
    {
      id: 5,
      Name: "Aisha Rahman",
      designation: "Senior Software Engineer",
      company: "Tech Solutions Ltd.",
      exproience: "8 years",
      Skill: "React, Node.js, Python, AWS",
      story:
        "Passionate developer who started coding at 16 and led multiple successful projects in fintech.",
      image:
        "https://media.istockphoto.com/id/1212006375/photo/confident-asian-businesswoman-in-office.jpg?s=612x612&w=0&k=20&c=SEgvQZiWHK1uqefySpyFTJ8oMHpdnWyjkoZymrFUpHA=",
    },
    {
      id: 6,
      Name: "Priya Sharma",
      designation: "Full Stack Developer",
      company: "Google",
      exproience: "6 years",
      Skill: "JavaScript, TypeScript, MongoDB, Docker",
      story:
        "Loves building scalable web apps and contributing to open-source projects.",
      image:
        "https://media.istockphoto.com/id/1489414046/photo/portrait-of-an-attractive-empowered-multiethnic-woman-looking-at-camera-and-charmingly.jpg?s=612x612&w=0&k=20&c=p9-7xtXTjNUUDYJVJmZ2pka98lr2xiFCM1jFLqpgF6Q=",
    },
    {
      id: 7,
      Name: "Rahul Kumar",
      designation: "Frontend Engineer",
      company: "Microsoft",
      exproience: "5 years",
      Skill: "Vue.js, Tailwind CSS, GraphQL",
      story:
        "UI/UX enthusiast who turned passion for design into a thriving career in tech.",
      image:
        "https://media.istockphoto.com/id/1139938843/photo/programmer-controlling-the-statistics-of-the-site.jpg?s=612x612&w=0&k=20&c=XsCr4nWhkhxPtnSHxvk5tsV-24az5K8PDvS-SMyYWbQ=",
    },
    {
      id: 8,
      Name: "Fatima Ali",
      designation: "UI/UX Designer",
      company: "Adobe",
      exproience: "7 years",
      Skill: "Figma, Adobe XD, Sketch, Prototyping",
      story:
        "Creative designer focused on user-centered experiences and beautiful interfaces.",
      image:
        "https://media.gettyimages.com/id/1429125771/photo/portrait-of-mature-indian-female-employee-in-office-indian-businesswoman-looking-at-camera.jpg?s=612x612&w=gi&k=20&c=9dkDWiKirlZ5rNTanpZuygOXpaMMrP8sJkCDEqvlvzA=",
    },
    {
      id: 9,
      Name: "Arjun Patel",
      designation: "Backend Developer",
      company: "Amazon",
      exproience: "9 years",
      Skill: "Java, Spring Boot, Kubernetes, Microservices",
      story:
        "Expert in building robust backend systems for high-traffic applications.",
      image:
        "https://media.istockphoto.com/id/1475344757/photo/smiling-software-engineer-holding-digital-tablet-while-standing-in-tech-office.jpg?s=612x612&w=0&k=20&c=o6LxT7s2R1S5aq3DrUUTRCRENgq88l5on5KWcd58ZHI=",
    },
    {
      id: 10,
      Name: "Marcus Johnson",
      designation: "Data Scientist",
      company: "Meta",
      exproience: "4 years",
      Skill: "Python, TensorFlow, SQL, Machine Learning",
      story:
        "Turned love for data into predictive models that drive business decisions.",
      image:
        "https://thumbs.dreamstime.com/b/headshot-portrait-smiling-ethnic-businessman-office-young-african-american-suit-pose-own-modern-profile-picture-happy-207731573.jpg",
    },
    {
      id: 11,
      Name: "Sofia Khan",
      designation: "DevOps Engineer",
      company: "Netflix",
      exproience: "10 years",
      Skill: "CI/CD, Terraform, Jenkins, Cloud Computing",
      story:
        "Ensures seamless deployments and high availability for global services.",
      image:
        "https://media.istockphoto.com/id/1265176370/photo/portrait-of-a-confident-young-businessman.jpg?s=612x612&w=0&k=20&c=Hr5Rn3WlBied-o4Qu2LiRc6wP_eHI8UMG9rl1v-_a9s=",
    },
    {
      id: 12,
      Name: "Lina Chen",
      designation: "Graphic Designer",
      company: "Canva",
      exproience: "5 years",
      Skill: "Photoshop, Illustrator, Branding, Motion Graphics",
      story:
        "Brings brands to life with stunning visuals and creative storytelling.",
      image:
        "https://media.istockphoto.com/id/1415537841/photo/asian-graphic-designer-working-in-office-artist-creative-designer-illustrator-graphic-skill.jpg?s=612x612&w=0&k=20&c=Cot30JpGiYsAA0SdsNtusecbHTKu_fyMBi1BT5i8GyY=",
    },
    {
      id: 13,
      Name: "Ahmed Hassan",
      designation: "Data Analyst",
      company: "Tesla",
      exproience: "6 years",
      Skill: "Excel, Tableau, R, Big Data",
      story:
        "Transforms raw data into actionable insights for innovative products.",
      image:
        "https://media.istockphoto.com/id/1313497158/photo/portrait-head-shot-of-young-attractive-asian-man-sitting-smiling-work-multiple-screen.jpg?s=612x612&w=0&k=20&c=GYdsa2Hl0kpFrj80bLdL2cffDX4Hsaj81zVtJHvjqMM=",
    },
    {
      id: 14,
      Name: "Maria Gonzalez",
      designation: "Digital Marketing Manager",
      company: "Spotify",
      exproience: "7 years",
      Skill: "SEO, Google Ads, Social Media, Analytics",
      story:
        "Grows audiences and drives engagement through smart digital strategies.",
      image:
        "https://www.shutterstock.com/image-photo/portrait-happy-hispanic-businesswoman-dressed-260nw-2670085949.jpg",
    },
  ];
  const story = devStory.find((story)=>story.id == id);
  if(!story){
    return <h2>story not found</h2>
  }
    return (
       <div className="rounded-xl shadow-lg overflow-hidden hover:shadow-xl shadow-cyan-950 hover:shadow-green-50 transition mt-10 m-10 ">
             <img
               src={story.image}
               alt={story.Name}
               className="object-cover w-full h-72"
             />
       
             <div className="p-5">
               <h2 className="text-xl font-semibold text-white  py-1">
                 {story.Name}
               </h2>
       
               <p className="text-sm text-white">
                 {story.designation}
               </p>
       
               <p className="text-sm mt-1 text-white">
                 <span className="font-medium">Company:</span> {story.company}
               </p>
       
               <p className="text-sm text-white">
                 <span className="font-medium">Experience:</span>{" "}
                 {story.exproience}
               </p>
       
               <p className="text-sm mt-2 text-white">
                 <span className="font-medium">Skills:</span> {story.Skill}
               </p>
       
               <p className="text-sm text-white mt-3 line-clamp-3">
                 {story.story}
               </p>
       
               <Link
                 href={`/stories/${story.id}`}
                 className="inline-block mt-4 w-full bg-blue-600 text-white py-2 text-center rounded-lg hover:bg-blue-700 transition"
               >
                 Contact
               </Link>
             </div>
           </div>
    );
};

export default storyDetailsPage;