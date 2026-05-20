import React from "react";
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListaProdutos({navigation} : any){

    const livro = {
        id:'123',
        titulo: 'Diário de um banana',
        editora: 'Vozes'

    }

    const handleVerDetalhe = () => {

        navigation.navigate('pag-detalhe' ,{
            idlivro: livro.id,
            titulolivro: livro.titulo,
            editoralivro: livro.editora,
            teste: 'olá',
        }
        )
    }


    return(
        <View style={style.container}>
            <Text style={{fontSize: 30}}>Lista de Produtos</Text>
            <Button
                title="Ver detalhes do Livro"
                onPress={handleVerDetalhe}
            />
        </View>
    );
}

const style = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'yellow',

    }
})