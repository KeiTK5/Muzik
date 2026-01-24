"use client";
import { useState } from "react";
import "./index.css";

import { StepBackwardOutlined, PlayCircleFilled, StepForwardOutlined, RetweetOutlined, EditOutlined, SoundOutlined, SwapOutlined } from "@ant-design/icons";

export default function index() {
    const [time, setTime] = useState(0);
    const [volume, setVolume] = useState(30);

    return (
        <div className="player-bar">
            <div className="playbar">
                <div className="avatar">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3jAvHYyvDwxMlf4PFBO7APbKmKxozggPmdA&s" alt="" />
                    <div className="info-tracking">
                        <div className="artist">T-ARA</div>
                        <div className="name-music">DAY BY DAY</div>
                    </div>
                </div>
                <div className="play-box">
                    <div className="buttons">
                        <div className="mix">
                            <SwapOutlined />
                        </div>
                        <div className="prev">
                            <StepBackwardOutlined />
                        </div>
                        <div className="play">
                            <PlayCircleFilled />
                        </div>
                        <div className="next">
                            <StepForwardOutlined />
                        </div>
                        <div className="repeat">
                            <RetweetOutlined />
                        </div>
                    </div>
                    <div className="time">
                        <input type="range" value={time} onChange={(e) => setTime(e.target.value)} />
                    </div>
                </div>
                <div className="task">
                    <div className="lyric">
                        <EditOutlined />
                    </div>
                    <div className="volume">
                        <div className="icon-volume">
                            <SoundOutlined />
                        </div>
                        <div className="range-volume">
                            <input type="range" value={volume} onChange={(e) => setVolume(e.target.value)} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="evernight">
                <img src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExanZqcDFmbGJncWs2enVjbXV6eHAxZnZxb2N1Z2Q4a3I5OThzeGRzeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/4gETSnMSjUExOpX641/giphy.gif" alt="" />
            </div>
        </div>
    );
}
