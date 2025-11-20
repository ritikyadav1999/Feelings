export type Advice = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author?: {
    name: string;
    username: string;
    avatar?: string;
    bio?: string;
    followers?: number;
  };
  publishedDate?: string;
  upvotes: number;
  downvotes: number;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  priority: "high" | "medium" | "low";
  featured?: boolean;
};

export const ADVICE: Advice[] = [
  {
    id: "a1",
    title: "How to Heal After a Heartbreak: A Complete Guide",
    excerpt: "Moving on from a breakup is never easy, but these proven strategies can help you heal and find yourself again.",
    content: `Heartbreak is one of the most painful experiences we go through in life. Whether it was a mutual decision or a sudden end, the pain feels overwhelming. But here's what you need to know: you will heal, and you will love again.

## Allow Yourself to Grieve

The first step to healing is acknowledging your pain. Don't try to suppress your emotions or pretend you're fine when you're not. Cry if you need to. Write in a journal. Talk to someone you trust. Your feelings are valid, and they deserve to be felt.

## Cut Contact (At Least Temporarily)

This is hard, but necessary. Unfollow them on social media. Delete their number. Remove the photos from your phone. You don't have to do this forever, but give yourself space to heal without constant reminders of what you lost.

## Focus on Yourself

Now is the time to rediscover who you are outside of that relationship. What did you love doing before you met them? What hobbies did you put aside? Reconnect with friends. Start that project you've been putting off. Invest in yourself.

## Understand That Time Heals

There's no timeline for healing. Some people move on in weeks, others take months or even years. Don't compare your journey to anyone else's. Trust the process, and trust that with time, the pain will lessen.

## Learn From the Experience

Every relationship teaches us something. What did you learn about yourself? What do you want in your next relationship? What red flags did you ignore? Use this experience to grow.

## When You're Ready, Open Your Heart Again

Healing doesn't mean you'll never love again. It means you've learned to love yourself first. When you're ready, you'll find someone who appreciates the person you've become.

Remember: healing isn't linear. Some days will be harder than others. But every day you choose to move forward is a victory. You've got this.`,
    category: "Heartbreak",
    tags: ["healing", "breakup", "self-care", "moving-on"],
    author: {
      name: "Dr. Sarah Chen",
      username: "@sarahcounselor",
      bio: "Licensed therapist | Relationship expert | Helping hearts heal",
      followers: 3456,
    },
    publishedDate: "2024-01-18",
    upvotes: 456,
    downvotes: 12,
    likes: 234,
    comments: 89,
    shares: 45,
    views: 1234,
    priority: "high",
    featured: true,
  },
  {
    id: "a2",
    title: "Signs You're in a Toxic Relationship and How to Leave",
    excerpt: "Recognizing toxic patterns is the first step to freedom. Here's how to identify them and protect yourself.",
    content: `Toxic relationships can be hard to recognize, especially when you're in the middle of one. Love can blind us to red flags, but your mental health and happiness matter more than staying in a harmful situation.

## Warning Signs

- Constant criticism and belittling
- Isolation from friends and family
- Controlling behavior
- Emotional manipulation
- Lack of respect for boundaries
- Walking on eggshells around them
- Feeling drained after interactions

## How to Leave Safely

Leaving a toxic relationship requires courage and planning. Tell someone you trust. Have a support system ready. If you're in danger, contact local resources. Your safety comes first.

## Healing After

Therapy can help. So can support groups. Surround yourself with people who lift you up. Remember: you deserve love, respect, and happiness.`,
    category: "Relationships",
    tags: ["toxic-relationships", "red-flags", "safety", "self-respect"],
    author: {
      name: "Marcus Johnson",
      username: "@marcusadvice",
      bio: "Relationship coach | Advocate for healthy relationships",
      followers: 2134,
    },
    publishedDate: "2024-01-15",
    upvotes: 389,
    downvotes: 8,
    likes: 198,
    comments: 67,
    shares: 34,
    views: 987,
    priority: "high",
    featured: true,
  },
  {
    id: "a3",
    title: "Building Self-Confidence: A Step-by-Step Guide",
    excerpt: "Low self-esteem holding you back? These practical strategies can help you build unshakeable confidence.",
    content: `Self-confidence isn't something you're born with—it's something you build. And the good news? Anyone can do it.

## Start Small

Set achievable goals. Celebrate small wins. Each success builds on the last, creating a foundation of confidence.

## Challenge Negative Self-Talk

That voice in your head that says you're not good enough? Challenge it. Replace negative thoughts with positive affirmations. You are capable. You are worthy.

## Take Care of Your Body

Exercise, eat well, get enough sleep. When you feel good physically, you feel better mentally.

## Step Outside Your Comfort Zone

Growth happens when you're uncomfortable. Try new things. Take risks. Fail, and learn from it.

## Surround Yourself with Positivity

Spend time with people who believe in you. Distance yourself from those who bring you down.

## Practice Self-Compassion

Be kind to yourself. You're human, and that means you'll make mistakes. That's okay. Learn from them and move forward.

Building confidence is a journey, not a destination. Be patient with yourself. You're doing better than you think.`,
    category: "Self-Improvement",
    tags: ["confidence", "self-esteem", "personal-growth", "motivation"],
    author: {
      name: "Emma Rodriguez",
      username: "@emmaempower",
      bio: "Life coach | Confidence builder | Helping people unlock their potential",
      followers: 4567,
    },
    publishedDate: "2024-01-12",
    upvotes: 523,
    downvotes: 5,
    likes: 312,
    comments: 78,
    shares: 56,
    views: 1456,
    priority: "high",
  },
  {
    id: "a4",
    title: "How to Set Healthy Boundaries in Relationships",
    excerpt: "Boundaries aren't walls—they're the foundation of healthy relationships. Learn how to set them with love and respect.",
    content: `Many people struggle with setting boundaries because they worry about seeming mean or selfish. But boundaries are actually an act of self-love and respect for others.

## What Are Boundaries?

Boundaries are limits you set to protect your physical, emotional, and mental well-being. They define what you're comfortable with and what you're not.

## Why They Matter

Without boundaries, you can feel taken advantage of, resentful, and drained. Healthy boundaries lead to healthier relationships.

## How to Set Them

1. Know your limits
2. Communicate clearly and kindly
3. Be consistent
4. Don't apologize for having boundaries
5. Respect others' boundaries too

## Examples

- "I need some alone time to recharge."
- "I'm not comfortable discussing that topic."
- "I can't help with that right now, but I can next week."

Remember: setting boundaries is a skill. It gets easier with practice.`,
    category: "Relationships",
    tags: ["boundaries", "healthy-relationships", "communication", "self-care"],
    author: {
      name: "Dr. Lisa Park",
      username: "@lisatherapist",
      bio: "Licensed therapist | Relationship expert | Boundary specialist",
      followers: 2890,
    },
    publishedDate: "2024-01-10",
    upvotes: 412,
    downvotes: 3,
    likes: 245,
    comments: 56,
    shares: 38,
    views: 1123,
    priority: "medium",
  },
  {
    id: "a5",
    title: "Dealing with Anxiety: Practical Coping Strategies",
    excerpt: "Anxiety can feel overwhelming, but these evidence-based techniques can help you manage it effectively.",
    content: `Anxiety is more common than you think, and there are proven ways to manage it. You're not alone, and you're not broken.

## Breathing Techniques

When anxiety hits, your breathing becomes shallow. Practice deep breathing: inhale for 4 counts, hold for 4, exhale for 4. Repeat.

## Grounding Exercises

Use the 5-4-3-2-1 technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. This brings you back to the present.

## Challenge Anxious Thoughts

Ask yourself: Is this thought helpful? Is it true? What's the worst that could happen, and how likely is it?

## Self-Care

Sleep, exercise, and nutrition all impact anxiety. Take care of your body, and your mind will follow.

## Seek Professional Help

If anxiety is interfering with your life, therapy can help. There's no shame in asking for support.

Remember: anxiety is manageable. With the right tools, you can live a full, happy life.`,
    category: "Mental Health",
    tags: ["anxiety", "mental-health", "coping-strategies", "self-care"],
    author: {
      name: "Dr. Michael Thompson",
      username: "@michaeltherapy",
      bio: "Clinical psychologist | Anxiety specialist | Mental health advocate",
      followers: 5234,
    },
    publishedDate: "2024-01-08",
    upvotes: 678,
    downvotes: 2,
    likes: 456,
    comments: 123,
    shares: 89,
    views: 2345,
    priority: "high",
    featured: true,
  },
  {
    id: "a6",
    title: "How to Communicate Better in Your Relationship",
    excerpt: "Good communication is the foundation of any healthy relationship. Here's how to improve yours.",
    content: `Most relationship problems stem from poor communication. The good news? Communication is a skill you can learn.

## Listen to Understand, Not to Respond

When your partner is talking, really listen. Don't just wait for your turn to speak. Try to understand their perspective.

## Use "I" Statements

Instead of "You always..." try "I feel..." This reduces defensiveness and opens up dialogue.

## Avoid Blame

Focus on the issue, not the person. Work together to solve problems, not to win arguments.

## Be Honest

Honesty builds trust. Even when it's hard, be truthful about your feelings and needs.

## Take Breaks

If a conversation gets too heated, take a break. Come back when you're both calmer.

## Show Appreciation

Don't just point out problems. Regularly express gratitude and appreciation for your partner.

Good communication takes practice, but it's worth it. Your relationship will be stronger for it.`,
    category: "Relationships",
    tags: ["communication", "relationships", "conflict-resolution", "love"],
    author: {
      name: "Jennifer Martinez",
      username: "@jennifercoach",
      bio: "Relationship coach | Communication expert | Helping couples connect",
      followers: 3456,
    },
    publishedDate: "2024-01-05",
    upvotes: 345,
    downvotes: 4,
    likes: 189,
    comments: 45,
    shares: 23,
    views: 876,
    priority: "medium",
  },
  {
    id: "a7",
    title: "Overcoming Fear of Rejection: A Practical Guide",
    excerpt: "Rejection hurts, but it doesn't have to control your life. Learn how to face your fears and put yourself out there.",
    content: `Fear of rejection holds so many people back from living their fullest lives. But rejection isn't the end of the world—it's just part of life.

## Reframe Rejection

Rejection isn't about your worth. It's about fit, timing, or circumstances beyond your control. Don't take it personally.

## Start Small

Practice putting yourself out there in low-stakes situations. The more you do it, the easier it gets.

## Build Resilience

Each rejection makes you stronger. You survived it. You can survive the next one too.

## Focus on What You Can Control

You can't control others' reactions, but you can control your effort, your attitude, and how you respond.

## Remember: Everyone Gets Rejected

Even the most successful people face rejection. It's not a sign that you're not good enough.

The only way to avoid rejection is to never try. And that's a much worse fate than rejection itself.`,
    category: "Self-Improvement",
    tags: ["rejection", "fear", "confidence", "personal-growth"],
    author: {
      name: "David Kim",
      username: "@davidmotivate",
      bio: "Life coach | Motivational speaker | Helping people overcome fear",
      followers: 4123,
    },
    publishedDate: "2024-01-03",
    upvotes: 267,
    downvotes: 6,
    likes: 156,
    comments: 34,
    shares: 19,
    views: 654,
    priority: "medium",
  },
  {
    id: "a8",
    title: "Recognizing and Managing Depression: A Guide",
    excerpt: "Depression is more than just sadness. Here's how to recognize it and get the help you need.",
    content: `Depression is a serious mental health condition that affects millions of people. If you're struggling, know that help is available and recovery is possible.

## Signs of Depression

- Persistent sadness or emptiness
- Loss of interest in activities you once enjoyed
- Changes in sleep or appetite
- Fatigue or lack of energy
- Difficulty concentrating
- Feelings of worthlessness or guilt
- Thoughts of death or suicide

## What to Do

If you're experiencing these symptoms, reach out. Talk to a therapist, a doctor, or someone you trust. You don't have to face this alone.

## Treatment Options

Therapy, medication, lifestyle changes, and support groups can all help. What works for one person might not work for another, and that's okay.

## Self-Care Matters

While professional help is important, self-care can support your recovery: exercise, sleep, nutrition, and social connection.

## You're Not Alone

Depression lies. It tells you you're alone, that you're broken, that things will never get better. But that's not true. Help is available. Recovery is possible. You matter.

If you're in crisis, please reach out to a crisis hotline or emergency services.`,
    category: "Mental Health",
    tags: ["depression", "mental-health", "self-care", "therapy"],
    author: {
      name: "Dr. Rachel Green",
      username: "@racheltherapy",
      bio: "Clinical psychologist | Depression specialist | Mental health advocate",
      followers: 6789,
    },
    publishedDate: "2024-01-01",
    upvotes: 789,
    downvotes: 1,
    likes: 567,
    comments: 156,
    shares: 112,
    views: 3456,
    priority: "high",
    featured: true,
  },
];

