import { NextResponse } from 'next/server';
import Replicate from 'replicate';

export async function POST() {
  try {
    const replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN,
    });

    const prompt = `High-contrast, professional studio portrait, black and white, depicting a stylish man in mid-stride. His lead foot, wearing a chunky lace-up combat boot, is angled directly towards the camera, with the textured sole dominating the extreme foreground. He wears high-waisted, relaxed-fit jeans, a dark fitted top, and an oversized, unbuttoned plaid shirt. Captured from an extreme low-angle (worm's-eye view) with a wide-angle lens (18mm-24mm) to create dramatic forced perspective. Bright, clean, high-key studio lighting with a pure white background and subtle, crisp shadows defining form and boot details. Confident, dynamic pose, sharp focus on the boot and the subject. Professional photography, 8k, ultra detailed, masterpiece`;

    const output = await replicate.run(
      "black-forest-labs/flux-1.1-pro" as any,
      {
        input: {
          prompt: prompt,
          aspect_ratio: "3:4",
          output_format: "png",
          output_quality: 100,
          safety_tolerance: 2,
          prompt_upsampling: true
        }
      }
    );

    return NextResponse.json({ output });
  } catch (error) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    );
  }
}
