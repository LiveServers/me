import { ImageResponse } from "next/og";
import { settings } from "../content/data";
export default function Og() {
  return new ImageResponse(
    <div
      style={{
        background: "#0b0b0d",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        width: "100%",
        height: "100%",
        fontSize: 54,
      }}
    >
      <div style={{ color: "#c8f560", fontSize: 144 }}>
        {settings.name + "."}
      </div>
      {settings.tagline + " " + settings.second}
    </div>,
  );
}
