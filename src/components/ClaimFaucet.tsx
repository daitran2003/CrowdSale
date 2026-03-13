import React from "react";
import { Button, ButtonProps } from "@chakra-ui/react";

interface IProps extends ButtonProps {}

export default function ClaimFaucet (props: IProps) {
  return (
    <Button variant="outline" {...props}>
      Claim Token Free
    </Button>
  );
}