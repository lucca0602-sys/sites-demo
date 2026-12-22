// Tudo que muda de um cliente para outro fica aqui.
window.BARBEARIA = {
  nome: "Velha Navalha",
  whatsapp: "", // ex.: "5511999999999". Vazio = modo demonstração, nada é enviado.
  servicos: [
    { nome: "Corte na tesoura ou máquina", preco: 55, min: 40 },
    { nome: "Barba com toalha quente", preco: 45, min: 30 },
    { nome: "Corte e barba", preco: 90, min: 70 },
    { nome: "Acabamento (pezinho)", preco: 20, min: 15 },
    { nome: "Sobrancelha na navalha", preco: 20, min: 10 },
    { nome: "Corte infantil (até 10 anos)", preco: 45, min: 35 }
  ],
  fechado: ["12-25", "01-01"], // feriados (mês-dia)
  // 0 = domingo. Cada dia: [abre, fecha] em horas; null = fechado.
  horarios: [null, null, [9, 20], [9, 20], [9, 20], [9, 20], [8, 18]]
};
