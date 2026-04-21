import { Text, TextProps } from "react-native";

export default function AppText(props: TextProps) {
  return (
    <Text
      {...props}
      className={`text-white font-normal ${props.className || ""}`}
    />
  );
}
