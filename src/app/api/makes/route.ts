import { NextResponse } from "next/server";
export async function GET() {
    const url = process.env.CAR_MAKES_API_URL!;
    const key = process.env.CAR_MAKES_API_KEY!;
    const host = process.env.CAR_MAKES_API_HOST!;

    if (!url || !key || !host) {
        return NextResponse.json(
            {error: "Faltan variables de entorno (CAR_MAKES_API)"},
            {status:500}
        );
    }

    const options = {
        method: 'GET',
        headers: {
            Accept: "application/json",
            'x-rapidapi-key': key,
            'x-rapidapi-host': host
        }
    };

    const response = await fetch(url, options);

    if (!response.ok) {
        const text = await response.text().catch(() => "");
        return NextResponse.json(
            {error: text || response.statusText},
            {status:response.status}
        );
    }

    const data = await response.json();
    return NextResponse.json(data);
    
}