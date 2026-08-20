
#  Este é um simples projeto de controle financeiro com o entuito de aprimorar algumas habilidades como funções, lógica e metodos nesta linguagem.

# 1- lista para agrupar e organizar todas as movimentações que ocorrem na conta
movimentacoes=[]

# 2- Criação e abertura das funções usadas no menu.
def adiciona_receita():
    #Essa função é criada para dicionar a receita na lista movimentacoes.

   # Solicita ao usuário as informações da nova receita.
    descricao=input('Escreva a descrição desta receita:  ')
    
    valor=float(input('Informe o valor de sua receita:  '))
    
    
    # Cria um dicionário representando a nova movimentação financeira.
    nova_receita={
        'tipo': "Receita",
        'descricao': descricao,
        'valor': valor 
    }
    movimentacoes.append(nova_receita)

    #pequena mensagem de conclusão para o usuario
    print(f'Receita "{descricao}" adicionada com sucesso!')


# Define a função responsável por adicionar uma nova despesa à lista de movimentações 
def adiciona_despesa():
    descricao=input('Adicione a descrição desta despesa e sua finalidade: ')
    valor=float(input('Informe o valor de sua despesa: '))


    nova_despesa={
    'tipo': 'Despesa',
    'descricao': descricao,
    'valor': valor
    }
    movimentacoes.append(nova_despesa)

    print(f'Despesa "{descricao}" adicionada com sucesso!')

# Define a função de listar todas as movimentações realizadas
def lista_movimentacoes():

    # Exibe o título da lista de movimentações
    print("----- Movimentações -----")

    # Realiza a numeração da lista(1-n), fazendo uma "converção" da posição 0 da lista
    for indice, dicionario in enumerate(movimentacoes, start=1):

        #  Mostra ao usuario as movimentações
         print(f"{indice}. {dicionario['tipo']}: {dicionario['descricao']} - R${dicionario['valor']:.2f}")
 
def mostra_saldo():
    # Inicializa as variáveis de saldo, receita e despesa
    saldo=0
    receita=0
    despesa=0

    # Percorre cada movimentação na lista de movimentações
    for movimentacao in movimentacoes:

        # Verifica o tipo da movimentação e atualiza os valores correspondentes
        if movimentacao['tipo']=='Receita':
            receita+=movimentacao['valor']
            saldo+=movimentacao['valor']
        elif movimentacao['tipo']=='Despesa':
            despesa+=movimentacao['valor']
            saldo-=movimentacao['valor']

    # Exibe o resumo financeiro para o usuário
    print("----- Resumo Financeiro -----")
    print(f"Receitas: R${receita:.2f}")
    print(f"Despesas: R${despesa:.2f}")
    print(f"Saldo: R${saldo:.2f}")

def remove_movimentacao():
    # Lista as movimentações para o usuário escolher qual deseja remover
    lista_movimentacoes()

    # Solicita ao usuário o número da movimentação que deseja remover
    numero=int(input("Digite o numero da movimentação que deseja remover: "))

    # Calcula o índice correspondente na lista (subtraindo 1)
    indice=numero-1

    # Verifica se o índice é válido e remove a movimentação correspondente
    if indice>=0 and indice < len(movimentacoes):
        del movimentacoes[indice]
        print("Movimentação removida com sucesso!")
    else:
        print("Movimentação inexistente.")

while True:
    print("===== Controle Financeiro =====")

    print(" 1- Adicionar receita")
    print(" 2- Adicionar despesa")
    print(" 3- Listar movimentações")
    print(" 4- Mostrar saldo")
    print(" 5- Remover movimentação")
    print(" 6- Sair")

    escolha=int(input("Digite o numero da ação que você deseja: "))


    if escolha== 1:
        adiciona_receita()

    elif escolha==2:
        adiciona_despesa()

    elif escolha==3:
       lista_movimentacoes()
    
    elif escolha==4:
        mostra_saldo()

    elif escolha==5:
        remove_movimentacao()
    
    elif escolha==6:
        break

    else:
        print('Opção invalida!')
