export const MessageStatus = {
    READ: "READ",
    SEND: "SENT",
    DELIVERED: "DELIVERED",
    IN_PROGRESS: "IN_PROGRESS",
} as const;

export type MessageStatus = (typeof MessageStatus)[keyof typeof MessageStatus];