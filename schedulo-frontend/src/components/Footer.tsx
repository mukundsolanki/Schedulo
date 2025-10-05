import React from "react";

function Footer(){
    return (
        <footer
            style={{
                backgroundColor: "#1a1a1a",
                color: "#fff",
                textAlign: "center",
                padding: "16px 0",
                marginTop: "20px"
            }}
        >
            <p>©{new Date().getFullYear()}
Schedulo. All rights reserved.</p>
        <p style={{fontSize: "14px"}}
>Built with ❤︎ by open source contributers. </p>
        </footer>
            
    );
}

export default Footer;