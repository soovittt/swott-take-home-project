import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'

export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { movieTitle } = await request.json()

    if (!movieTitle) {
      return NextResponse.json({ error: 'Movie title is required' }, { status: 400 })
    }

    // Hit OpenAI API for streaming response
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_KEY_SWOTT}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a movie expert. Provide one interesting, lesser-known fact about the given movie. Keep it concise (1-2 sentences) and engaging. Focus on behind-the-scenes details, production facts, or cultural impact.'
          },
          {
            role: 'user',
            content: `Tell me one interesting fact about the movie "${movieTitle}".`
          }
        ],
        max_tokens: 100,
        temperature: 0.8,
        stream: true,
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`)
    }

    // Set up streaming response
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader()
        if (!reader) {
          controller.close()
          return
        }

        try {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = new TextDecoder().decode(value)
            const lines = chunk.split('\n')

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6)
                if (data === '[DONE]') {
                  controller.close()
                  return
                }

                try {
                  const parsed = JSON.parse(data)
                  const content = parsed.choices[0]?.delta?.content
                  if (content) {
                  controller.enqueue(new TextEncoder().encode(content))
                  }
                } catch (e) {
                  // Ignore malformed chunks
                }
              }
            }
          }
        } catch (error) {
          console.error('Streaming error:', error)
        } finally {
          controller.close()
        }
      }
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })

  } catch (error) {
    console.error('Error generating movie fact:', error)
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Unknown error',
      fallbackFact: 'This movie has captivated audiences with its unique storytelling and memorable characters.'
    }, { status: 500 })
  }
}
