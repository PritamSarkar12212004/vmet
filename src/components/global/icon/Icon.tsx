import FontAwesome6 from "@react-native-vector-icons/fontawesome";
import React from "react";

interface IconProps {
    name: string;
    size?: number;
    color?: string;
}

const Icon = ({ name, size = 24, color = "black" }: IconProps) => {
    return <FontAwesome6 name={name} size={size} color={color} />;
};

export default Icon;
