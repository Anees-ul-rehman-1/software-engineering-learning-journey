export function formatDate(createdAt) {
    const createdDate = new Date(createdAt);

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const time = createdDate.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
    });

    if (createdDate.toDateString() === today.toDateString())
        return `Today, ${time}`;

    if (createdDate.toDateString() === yesterday.toDateString())
        return `Yesterday, ${time}`;

    return createdDate.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    })
}