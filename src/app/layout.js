import Header from "@components/HeaderBar";
import PlayerBar from "@components/PlayerBar";
import "antd/dist/reset.css";
import "./index.css";
export default function RootLayout({ children }) {
    return (
        <>
            <html lang="en">
                <body>
                    <div className="container">
                        <Header />
                        <div className="layout">{children}</div>
                        <PlayerBar />
                    </div>
                </body>
            </html>
        </>
    );
}
