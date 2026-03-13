import type { AppProps } from "next/app"
import { ChakraProvider } from "@chakra-ui/react"
 import { theme } from '../src/themes/index'
import { Children } from "react";
export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    //value = {system} trong charka v3
    
    <ChakraProvider value ={theme}> 
      
      <Component {...pageProps} />
    
    </ChakraProvider>
  
  )
}
