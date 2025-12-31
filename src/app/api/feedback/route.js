import { connect } from "@/app/lib/dataConnect";
import { revalidatePath } from "next/cache";



const feedbackCollection = connect("feedbacks");

export async function GET(request) {
    
const result = await feedbackCollection.find().toArray();
return Response.json(result)
}

export async function POST(request) {
    const {message}= await request.json();
    if (!message || typeof message !== "string") {
        return Response.json(
            { message: "Please send a valid message" },
            { status: 400 }
        );
    }
    const newFedback = {message, date:new Date().toISOString()};

    const result = feedbackCollection.insertOne(newFedback);
     revalidatePath("/feedback")
    
    return Response.json(result);
}

