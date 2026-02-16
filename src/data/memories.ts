export interface Memory {
    id: string;
    title: string;
    caption: string;
    message: string;
    image: string;
    modalImage?: string; // Optional: different image for modal display
    position: { top: string; left: string };
}

export const memories: Memory[] = [
    {
        id: "mug",
        title: "Coffee & Conversation",
        caption: "That first meet-up ☕",
        message: "You know that nervous energy when you're trying to seem cool but your hands are shaking? Yeah, that was me. But somehow talking to you felt... easy. Like I could actually be myself. The coffee? Mid. The company? Top tier.",
        image: "/assets/mug.png",
        position: { top: "70%", left: "30%" }
    },
    {
        id: "phone",
        title: "The Text That Started It All",
        caption: "'Ahla' never felt so important 📱",
        message: "I rewrote that message like 10 times. Should I say hi? Hey? Add an emoji? I settled on 'Ahla' and hit send before I could overthink it more. When you replied... let's just say I couldn't stop grinning like an idiot.",
        image: "/assets/phone.png",
        modalImage: "/assets/text.png",
        position: { top: "30%", left: "65%" }
    },
    {
        id: "frame",
        title: "That One Photo",
        caption: "You weren't even trying 📷",
        message: "This picture is proof that you look amazing even when you're not posing. Just you being you, laughing at something random. Every time I see it, I'm reminded why I can't stop thinking about you.",
        image: "/assets/frame.png",
        modalImage: "/assets/loj.png",
        position: { top: "28%", left: "30%" }
    },
    {
        id: "plush",
        title: "Yaatek Douda",
        caption: "🧸",
        message: "Yaatek Douda ❤️",
        image: "/assets/plush.png",
        position: { top: "70%", left: "65%" }
    },
    {
        id: "letter",
        title: "Things I'm Too Shy to Say",
        caption: "Words I can't say out loud 💌",
        message: "So here's the thing... I think you're amazing. Like, genuinely. The way you laugh, the way you think, the way you make everything more interesting. I'm not great at this whole 'expressing feelings' thing, but I wanted you to know.",
        image: "/assets/letter.png",
        position: { top: "76%", left: "47%" }
    },
    {
        id: "night",
        title: "Late Night Thoughts",
        caption: "A screenshot of that late night text that made me smile for hours 🌙",
        message: "You know, that text you sent late at night? I keep replaying it in my head whenever I miss you. It was so wholesome and genuine, and honestly, it made my whole week. Sometimes the best conversations happen when the world is quiet, and that one just stuck with me.",
        image: "/assets/night.png",
        modalImage: "/assets/nighttext.png",
        position: { top: "48%", left: "47%" }
    },
    {
        id: "favpic",
        title: "Fav Pic Together",
        caption: "This picture means the world to me. Every time I see it, it brings back so many memories and reminds me of all the fun, weird, and sweet moments we've shared.",
        message: "I don't know if you realize how much this photo makes me smile. It's not just about how we look (which is, let's be honest, pretty cute), but about everything it represents. Every time I see it, I remember how easy it is to be around you, and how much I want to make more memories like this.",
        image: "/assets/us.png",
        modalImage: "/assets/together.jpeg",
        position: { top: "20%", left: "47%" }
    }
];
