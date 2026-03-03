import { ImageResponse } from 'next/og'
import fs from 'fs'
import path from 'path'
 
// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
// Image generation
export default async function Icon() {
  // Load the Pacifico font from the public folder
  const pacificoFont = fs.readFileSync(path.join(process.cwd(), 'public', 'Pacifico-Regular.ttf'))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px',
          fontWeight: '900',
          color: 'white',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          fontFamily: 'Pacifico, cursive',
          textShadow: '2px 2px 4px rgba(0,0,0,0.7), 0 0 1px rgba(255,255,255,0.3)',
          WebkitTextStroke: '0.5px rgba(255,255,255,0.2)',
        }}
      >
        CB
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Pacifico',
          data: pacificoFont,
        },
      ],
    }
  )
}