import { Stack } from 'expo-router';
import { ColecaoProvider } from '../src/colecao';
export default function Layout(){return <ColecaoProvider><Stack screenOptions={{headerTitle:'IFMA · Projeto didático',headerTintColor:'#166534'}} /></ColecaoProvider>}
