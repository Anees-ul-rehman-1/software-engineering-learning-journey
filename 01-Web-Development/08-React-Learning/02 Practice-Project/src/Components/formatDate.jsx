function formateDate(timestamp) {
    if (!timestamp) return "";

    const noteDate = new Date(timestamp);
    const now = new Date();

    const startofToay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
    );

    const startofNoteDay = new Date(
        noteDate.getFullYear(),
        noteDate.getMonth(),
        noteDate.getDate(),
    )

    const diffDays = Math.round((startofToay - startofNoteDay) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        const time = noteDate.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
        return `Today, ${time}`;
    }

    if (diffDays === 1) return "Yesterday";

    return noteDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}


export { formateDate }