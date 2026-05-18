// ========== Dados Mockados ==========

const produtosCardapio = [
    { nome: "Acarajé recheado",      preco: 12.00, imagem: "midias/acarajerecheado.png",     descricao: "Bolinho de feijão-fradinho frito no dendê, recheado com vatapá e camarão.", detalhe: "Receita tradicional baiana, levemente apimentada. Serve 2 pessoas.", tempo: "20-30 min", avaliacao: "⭐⭐⭐⭐☆ (4,9)" },
    { nome: "Amendoim frito",        preco: 8.00,  imagem: "midias/amendoinfrito.png",      descricao: "Amendoim torrado e crocante, perfeito para petiscar.", detalhe: "Frito na medida certa. Serve 1 pessoa.", tempo: "5-10 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Bolo de milho",         preco: 8.00,  imagem: "midias/bolodemilho.png",        descricao: "Bolo de milho fofinho e levemente adocicado.", detalhe: "Caseiro, úmido, com casquinha dourada. Serve 2 pessoas.", tempo: "15-25 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Coxinha",               preco: 7.50,  imagem: "midias/coxinha.png",            descricao: "Coxinha dourada e crocante, recheio cremoso.", detalhe: "Massa macia por dentro, recheada com frango. Serve 1 pessoa.", tempo: "10-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Coxinha de feijão",     preco: 7.50,  imagem: "midias/coxinhadefeijao.png",    descricao: "Coxinha crocante feita com massa de feijão.", detalhe: "Massa de feijão, recheada e frita. Serve 1 pessoa.", tempo: "10-20 min", avaliacao: "⭐⭐⭐⭐☆ (4,9)" },
    { nome: "Coxinha de macaxeira",  preco: 7.50,  imagem: "midias/coxinhademacaxeira.png", descricao: "Coxinha crocante com massa de macaxeira.", detalhe: "Massa de macaxeira, recheada com carne ou frango. Serve 1 pessoa.", tempo: "10-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Cuscuz com manteiga",   preco: 8.00,  imagem: "midias/cuscuzcommanteiga.png",  descricao: "Cuscuz nordestino quentinho com manteiga.", detalhe: "Preparado no vapor, leve e macio. Serve 2 pessoas.", tempo: "10-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Enroladinho de salsicha", preco: 7.00, imagem: "midias/enroladinhodesalsicha.png", descricao: "Massa fofinha recheada com salsicha.", detalhe: "Assado ou frito, dourado por fora. Serve 1 pessoa.", tempo: "15-25 min", avaliacao: "⭐⭐⭐⭐☆ (4,9)" },
    { nome: "Espetinho",             preco: 7.50,  imagem: "midias/espetinho.png",          descricao: "Espetinho grelhado na hora, suculento.", detalhe: "Preparado na brasa, carne macia. Serve 2 pessoas.", tempo: "10-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Macaxeira com carne de sol", preco: 14.00, imagem: "midias/macaxeiracomcarnedesol.png", descricao: "Macaxeira macia com carne de sol.", detalhe: "Macaxeira cozida, carne de sol dourada. Serve 2 pessoas.", tempo: "10-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Mini hambúrguer",       preco: 6.00,  imagem: "midias/minihamburguer.png",    descricao: "Mini hambúrguer suculento para lanche rápido.", detalhe: "Pão macio, hambúrguer na chapa. Serve 1 pessoa.", tempo: "10-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Mungunzá",              preco: 5.00,  imagem: "midias/mugunza.png",            descricao: "Doce tradicional com milho, leite e coco.", detalhe: "Cremoso, quentinho, sabor marcante. Serve 1 pessoa.", tempo: "10-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Pamonha",               preco: 6.00,  imagem: "midias/pamonha.png",            descricao: "Pamonha de milho cremosa, sabor doce.", detalhe: "Milho fresco preparado na palha. Serve 1 pessoa.", tempo: "15-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Pão de queijo",         preco: 4.00,  imagem: "midias/paodequeijo.png",        descricao: "Pão de queijo quentinho e macio.", detalhe: "Casquinha crocante, interior macio. Serve 1 pessoa.", tempo: "10-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Pastel de vento",       preco: 4.50,  imagem: "midias/pasteldevento.png",      descricao: "Pastel leve e crocante, massa sequinha.", detalhe: "Massa fina e bem frita. Serve 1 pessoa.", tempo: "10-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Queijo na brasa",       preco: 5.50,  imagem: "midias/queijonabrasa.png",      descricao: "Queijo coalho assado na brasa.", detalhe: "Casquinha dourada, interior macio. Serve 1 pessoa.", tempo: "10-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Tapioca com carne",     preco: 8.00,  imagem: "midias/tapioca.png",            descricao: "Tapioca macia recheada com carne temperada.", detalhe: "Goma fresca, carne suculenta. Serve 2 pessoas.", tempo: "15-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Tapioca com carne de sol", preco: 10.00, imagem: "midias/tapiocacomcarnedesol.png", descricao: "Tapioca recheada com carne de sol.", detalhe: "Goma fresca, carne de sol macia. Serve 2 pessoas.", tempo: "15-20 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Toscana na brasa",      preco: 8.50,  imagem: "midias/toscananabrasa.png",     descricao: "Linguiça toscana assada na brasa.", detalhe: "Dourada por fora, suculenta por dentro. Serve 2 pessoas.", tempo: "15-25 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Açaí",                  preco: 4.50,  imagem: "midias/sucoacai.png",           descricao: "Açaí gelado e cremoso.", detalhe: "Polpa cremosa, servida gelada. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de abacaxi",       preco: 6.50,  imagem: "midias/sucodeabacaxi.png",      descricao: "Suco natural de abacaxi, refrescante.", detalhe: "Abacaxi fresco, doce e ácido. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de acerola",       preco: 4.50,  imagem: "midias/sucodeacerola.png",      descricao: "Suco natural de acerola, vitamina C.", detalhe: "Acerolas frescas, levemente ácido. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de caju",          preco: 6.50,  imagem: "midias/sucodecaju.png",         descricao: "Suco natural de caju, doce e refrescante.", detalhe: "Caju fresco, sabor suave. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de coco",          preco: 6.50,  imagem: "midias/sucodecoco.png",         descricao: "Suco de coco natural, leve e hidratante.", detalhe: "Água de coco, sabor suave. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de goiaba",        preco: 6.50,  imagem: "midias/sucodegoiaba.png",       descricao: "Suco natural de goiaba, doce e refrescante.", detalhe: "Goiabas frescas, textura encorpada. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de graviola",      preco: 6.50,  imagem: "midias/sucodegraviola.png",     descricao: "Suco de graviola cremoso, sabor suave.", detalhe: "Graviola fresca, equilibrado. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de laranja",       preco: 6.50,  imagem: "midias/sucodelaranja.png",      descricao: "Suco natural de laranja, fresco.", detalhe: "Laranjas frescas, espremido na hora. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Limonada",              preco: 6.50,  imagem: "midias/sucodelimao.png",        descricao: "Limonada natural, refrescante.", detalhe: "Limões frescos, equilibrada. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de maracujá",      preco: 6.50,  imagem: "midias/sucodemaracuja.png",     descricao: "Suco de maracujá natural, refrescante.", detalhe: "Maracujá fresco, intenso. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" },
    { nome: "Suco de pitaya",        preco: 6.50,  imagem: "midias/sucodepitaya.png",       descricao: "Suco de pitaya leve e refrescante.", detalhe: "Pitaya fresca, sabor delicado. Serve 1 pessoa.", tempo: "5-15 min", avaliacao: "⭐⭐⭐⭐⭐ (5,0)" }
];

const produtosPromocoes = [
    { nome: "Tapioca com carne",     preco: 8.00,  imagem: "midias/tapioca.png",            descricao: "Tapioca macia recheada com carne temperada." },
    { nome: "Mungunzá",              preco: 5.00,  imagem: "midias/mugunza.png",            descricao: "Doce tradicional com milho, leite e coco." },
    { nome: "Açaí",                  preco: 4.50,  imagem: "midias/sucoacai.png",           descricao: "Açaí gelado e cremoso." },
    { nome: "Suco de acerola",       preco: 4.50,  imagem: "midias/sucodeacerola.png",      descricao: "Suco natural de acerola, vitamina C." }
];

const recompensasMock = [
    { pontos: 50,  desconto: 5  },
    { pontos: 100, desconto: 10 },
    { pontos: 200, desconto: 20 },
    { pontos: 350, desconto: 35 },
    { pontos: 500, desconto: 50 },
    { pontos: 1000, desconto: 100 }
];

const unidades = [
    { nome: "São Luís - Centro", tipo: "capital" },
    { nome: "São José de Ribamar", tipo: "interior" },
    { nome: "Raposa", tipo: "interior" },
    { nome: "Paço do Lumiar", tipo: "interior" },
    { nome: "Barreirinhas", tipo: "interior" },
    { nome: "Fortaleza", tipo: "capital" },
    { nome: "Recife", tipo: "capital" },
    { nome: "Salvador", tipo: "capital" },
    { nome: "Natal", tipo: "capital" },
    { nome: "João Pessoa", tipo: "capital" }
];

const cardapioPorUnidade = {
    "São Luís - Centro":    produtosCardapio,
    "Fortaleza":            produtosCardapio,
    "Recife":               produtosCardapio,
    "Salvador":             produtosCardapio,
    "Natal":                produtosCardapio,
    "João Pessoa":          produtosCardapio,

    "Paço do Lumiar": [
        produtosCardapio[0], produtosCardapio[1], produtosCardapio[2], 
        produtosCardapio[3], produtosCardapio[4], produtosCardapio[5],  
        produtosCardapio[16], produtosCardapio[11], produtosCardapio[18], 
        produtosCardapio[20], produtosCardapio[6], produtosCardapio[7], 
        produtosCardapio[8], produtosCardapio[9], produtosCardapio[10], 
        produtosCardapio[13], produtosCardapio[15], produtosCardapio[19], 
        produtosCardapio[21], produtosCardapio[24], produtosCardapio[25], 
        produtosCardapio[27]
    ],
    "São José de Ribamar": [
        produtosCardapio[0], produtosCardapio[1], produtosCardapio[2],
        produtosCardapio[3], produtosCardapio[4], produtosCardapio[5],
        produtosCardapio[16], produtosCardapio[11], produtosCardapio[18], produtosCardapio[20], produtosCardapio[8], produtosCardapio[9], 
        produtosCardapio[10], produtosCardapio[14], produtosCardapio[15], 
        produtosCardapio[19], produtosCardapio[22], produtosCardapio[23],
        produtosCardapio[25], produtosCardapio[28]
    ],
    "Raposa": [
        produtosCardapio[0], produtosCardapio[1], produtosCardapio[2],
        produtosCardapio[3], produtosCardapio[4], produtosCardapio[5],
        produtosCardapio[16], produtosCardapio[11], produtosCardapio[18], produtosCardapio[20], produtosCardapio[6], produtosCardapio[14],
        produtosCardapio[22], produtosCardapio[25], produtosCardapio[26],
        produtosCardapio[27]
    ],
    "Barreirinhas": [
        produtosCardapio[0], produtosCardapio[1], produtosCardapio[2],
        produtosCardapio[3], produtosCardapio[4], produtosCardapio[5],
        produtosCardapio[16], produtosCardapio[11], produtosCardapio[18], produtosCardapio[20], produtosCardapio[13],produtosCardapio[27]
    ]
};