import Header from "@components/Header";
import "antd/dist/reset.css";

export default function RootLayout({ children }) {
    return (
        <>
            <Header />
            <html lang="en">
                <body>{children}</body>
            </html>
        </>
    );
}
