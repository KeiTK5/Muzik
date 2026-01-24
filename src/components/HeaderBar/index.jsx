import React from "react";
import { VerticalRightOutlined, SearchOutlined } from "@ant-design/icons";
import "./index.css";

export default function index() {
    return (
        <div className="header">
            <div className="logo">
                Muzik <VerticalRightOutlined />
            </div>
            <div className="search-bar">
                <input type="text" className="fill-music-name" placeholder="Search" />
                <div className="search-icon">
                    <SearchOutlined />
                </div>
            </div>
        </div>
    );
}
