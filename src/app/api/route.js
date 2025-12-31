
export const feedback = [
    {
        id:1,
        message:'wow food is sweet 1'
    },
    {
        id:2,
        message:'wow food is sweet 2'
    },
]
export async function GET() {
    
    return Response.json({
        status:200,
       
        message:"yahooo , api create"

    })
}