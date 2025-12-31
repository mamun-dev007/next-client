import { connect } from "@/app/lib/dataConnect";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

// get method

export async function GET(request, { params }) {
  const { id } = await params;
  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  if (typeof id !== "string" || id.length !== 24) {
    return Response.json(
      { error: "Invalid ID format. Must be a 24-character hex string" },
      { status: 400 }
    );
  }
  const feedbackCollection = connect("feedbacks");

  const query = { _id: new ObjectId(id) };

  const result = await feedbackCollection.findOne(query);
  return Response.json(result);
}

// delete

export async function DELETE(request, { params }) {
  const { id } = await params;
  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  if (typeof id !== "string" || id.length !== 24) {
    return Response.json(
      { error: "Invalid ID format. Must be a 24-character hex string" },
      { status: 400 }
    );
  }
  const feedbackCollection = connect("feedbacks");

  const query = { _id: new ObjectId(id) };

  const result = await feedbackCollection.deleteOne(query);
  return Response.json(result);
}

// update

export async function PATCH(request, { params }) {
  const { id } = await params;
  const { message } = await request.json();
  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  if (typeof id !== "string" || id.length !== 24) {
    return Response.json(
      { error: "Invalid ID format. Must be a 24-character hex string" },
      { status: 400 }
    );
  }

  if (!message || typeof message !== "string") {
    return Response.json({ error: "Invalid message" }, { status: 400 });
  }

  const feedbackCollection = connect("feedbacks");

  const query = { _id: new ObjectId(id) };
  const update = { $set: { message } };

  const result = await feedbackCollection.updateOne(query, update);
  return Response.json(result);
}
