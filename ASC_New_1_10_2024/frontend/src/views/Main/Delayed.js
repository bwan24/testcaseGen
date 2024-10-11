import React, { useState, useEffect } from 'react';
import '../../TypingBubble.css';

const Delayed = ({ children, waitBeforeShow }) => {
    const [isShown, setIsShown] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsShown(true);
        }, waitBeforeShow);

        // var chatWindow = document.getElementById("new-notification")
        // console.log(chatWindow)
        // chatWindow.scrollTo = chatWindow.scrollHeight

        return () => clearTimeout(timer);
    }, [waitBeforeShow]);

    return isShown ?
        children :
        <div className="typing-bubble-container">
            <div className="typing-bubble">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
        </div>;
};

export default Delayed;
