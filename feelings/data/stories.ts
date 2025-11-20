export type Story = {
    id: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    likes: number;
    cover?: string;
    content?: string;
    author?: {
      name: string;
      username: string;
      avatar?: string;
      bio?: string;
      followers?: number;
    };
    publishedDate?: string;
    reactions?: {
      heart: number;
      love: number;
      wow: number;
      support: number;
    };
    comments?: number;
    shares?: number;
  };
  
  export const STORIES: Story[] = [
    {
      id: "s1",
      title: "The Last Train Home",
      excerpt: "We both missed the bus and ended up talking until dawn...",
      category: "College Romance",
      readTime: "4 min",
      likes: 124,
      cover: "/images/story1.jpg",
      content: `It was 11:47 PM when I realized we'd both missed the last bus home. The rain had started falling in sheets, and we were the only two people left at the station, huddled under the small shelter that barely kept us dry.

"I guess we're stuck here," you said, pulling your jacket tighter around you. Your voice had that nervous laugh in it, the one I'd come to recognize over the past few weeks of our shared commute.

"Yeah, looks like it," I replied, trying to sound casual even though my heart was doing something strange in my chest. "There's a 24-hour café about two blocks away. We could wait there until the morning bus comes."

You looked at me, really looked at me, and I saw something shift in your eyes. "Okay," you said. "But you're buying the first round of coffee."

That night changed everything. We talked about everything and nothing—your dreams of becoming a writer, my fear of never finding my place in the world, the way you always put too much sugar in your coffee, how I could never remember to bring an umbrella.

By the time the sun rose, painting the sky in shades of orange and pink, I knew I was falling for you. And when you reached across the table to brush a stray hair from my face, I knew you felt it too.

We've been together for three years now, and every time we pass that bus station, you still smile and say, "Remember when we got stuck here?"

I remember. I'll always remember.`,
      author: {
        name: "Alex Morgan",
        username: "@alexwrites",
        bio: "Romance writer | Coffee enthusiast | Believer in serendipity",
        followers: 1247,
      },
      publishedDate: "2024-01-15",
      reactions: {
        heart: 89,
        love: 124,
        wow: 23,
        support: 45,
      },
      comments: 34,
      shares: 12,
    },
    {
      id: "s2",
      title: "A Letter I Never Sent",
      excerpt: "I wrote it the night before he left for the city, and never mailed it...",
      category: "Heartbreak",
      readTime: "6 min",
      likes: 98,
      cover: "/images/story2.jpg",
      content: `I wrote this letter the night before you left for the city. I wrote it with shaking hands and tear-stained paper, pouring every unsaid word onto the page. I wrote about how I loved you, how I was scared to lose you, how I wished you'd stay.

But I never sent it.

I kept it in a drawer, folded and refolded so many times the creases became permanent. Every time I thought about sending it, something stopped me. Pride, maybe. Or fear. Or the knowledge that some things are better left unsaid.

You left. You built a life in that city, found success, found someone new. And I stayed here, with my letter and my regrets.

I still have that letter. I read it sometimes, when the nights are long and the silence is too loud. The words haven't changed, but I have. I've learned that sometimes the things we don't say are the things that define us.

Maybe one day I'll send it. Maybe one day I'll let go. But for now, it stays in that drawer, a reminder of the love I was too afraid to fight for.`,
      author: {
        name: "Sam Taylor",
        username: "@samthoughts",
        bio: "Poet | Dreamer | Still learning to let go",
        followers: 892,
      },
      publishedDate: "2024-01-10",
      reactions: {
        heart: 67,
        love: 98,
        wow: 15,
        support: 78,
      },
      comments: 28,
      shares: 19,
    },
    {
      id: "s3",
      title: "Coffee, Rain and Confessions",
      excerpt: "She laughed, spilled coffee, and revealed a secret that changed everything...",
      category: "Slice of Life",
      readTime: "3 min",
      likes: 76,
      cover: "/images/story3.jpg",
      content: `The coffee shop was nearly empty when she walked in, shaking rain from her umbrella. I was in my usual corner, trying to write, failing to write, when she sat down at the table next to mine.

"Sorry," she said, noticing my scattered papers. "I didn't mean to interrupt."

"You're not," I said, and meant it.

She ordered a latte, and when it came, she laughed at something on her phone, and the laugh was so genuine, so full of joy, that I found myself smiling too. Then she reached for her cup, missed, and spilled coffee all over my notebook.

"Oh my god, I'm so sorry!" she said, grabbing napkins and trying to help me clean up.

"It's okay," I said, and it was. The coffee had only touched the edges, and honestly, I wasn't writing anything good anyway.

We started talking. About the rain, about coffee, about nothing important. And then, somehow, we were talking about everything important. She told me about her fear of never finding someone who understood her, about the job she hated but couldn't quit, about the dreams she'd put on hold.

I told her about my writing, about how I felt stuck, about how I'd forgotten why I started in the first place.

"Maybe," she said, looking at me with those bright eyes, "we're both just waiting for the right moment to start again."

Maybe she was right. Maybe we both were.`,
      author: {
        name: "Jordan Lee",
        username: "@jordanwrites",
        bio: "Storyteller | Coffee shop regular | Finding magic in everyday moments",
        followers: 1563,
      },
      publishedDate: "2024-01-08",
      reactions: {
        heart: 54,
        love: 76,
        wow: 12,
        support: 34,
      },
      comments: 21,
      shares: 8,
    },
    {
      id: "s4",
      title: "The Midnight Text That Changed Everything",
      excerpt: "It was 2 AM when I received a text from someone I hadn't heard from in three years...",
      category: "Romantic",
      readTime: "5 min",
      likes: 234,
      cover: "/images/story4.jpg",
      content: `It was 2:17 AM on a Tuesday when my phone buzzed. I was half-asleep, scrolling through old photos, when I saw your name appear on my screen.

"Are you awake?"

Three words. That's all it took to send my heart racing.

I hadn't heard from you in three years. Three years of wondering, of hoping, of trying to forget. Three years of pretending I didn't still think about you every single day.

"Yes," I typed back, my fingers shaking. "I'm awake."

The dots appeared. Disappeared. Appeared again. You were typing, deleting, retyping. I could almost feel your hesitation through the screen.

"I've been thinking about you," you finally sent. "About us. About what we had."

I didn't know what to say. Part of me wanted to tell you to leave me alone, that I'd moved on, that I was happy without you. But the other part—the bigger part—wanted to know why. Why now? Why after all this time?

"I know it's late," you continued. "And I know I have no right to text you. But I can't stop thinking about that night we spent talking until sunrise. About how you made me laugh. About how you made me feel."

I remembered that night. We were at your apartment, sitting on your balcony, watching the city lights. You told me about your dreams, your fears, your hopes. I told you about mine. And somewhere between the second bottle of wine and the first light of dawn, I realized I was falling in love with you.

But then you left. You got that job offer in another city, and you took it. You said it was the opportunity of a lifetime, and I couldn't ask you to stay. So I let you go, and I told myself it was for the best.

"I made a mistake," your text said. "I should have asked you to come with me. I should have fought for us."

My heart was pounding. I wanted to call you, to hear your voice, to tell you that I'd been waiting for this moment for three years. But I was scared. Scared of getting hurt again. Scared of opening my heart to someone who might leave again.

"I'm coming back," you sent. "I'm moving back to the city next month. And I know I have no right to ask, but... can we talk? Can we try again?"

I looked at my phone, at those three words that had started it all. "Are you awake?"

And I realized I'd been waiting for this. Waiting for you to come back. Waiting for a second chance.

"Yes," I typed. "I'm awake. And yes, we can talk."

Because sometimes, the best stories are the ones that get a second chapter.`,
      author: {
        name: "Maya Chen",
        username: "@mayawrites",
        bio: "Romance novelist | Believer in second chances | Writing about love, loss, and everything in between",
        followers: 2847,
      },
      publishedDate: "2024-01-20",
      reactions: {
        heart: 156,
        love: 234,
        wow: 45,
        support: 89,
      },
      comments: 67,
      shares: 34,
    },
  ];
  