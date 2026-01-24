"use client";

import { Layout } from "antd";
import Header from "@components/HeaderBar";

import TrackList from "@components/TrackList";

export default function Home() {
    return (
        <div className="content">
            <TrackList />
        </div>
    );
}
