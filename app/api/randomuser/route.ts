import { NextResponse } from 'next/server';

const BASE_URL = 'https://randomuser.me/api/';

export async function GET(request: Request) {
    const {searchParams} = new URL(request.url);
    const results = searchParams.get('results') || '1';
    const params = new URLSearchParams();
    params.set('results', results);
    const url = `${BASE_URL}?${params.toString()}`;
    try{
        const response = await fetch(url);
        const data = await response.json();
        if (!response.ok) {
            return NextResponse.json(
                { error: 'Failed to fetch data from Random User API' },
                { status: response.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching random user:', error);
        return NextResponse.json({ error: 'Failed to fetch random user' }, { status: 500 });
    }

      
}