CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao VARCHAR(255),
    preco DECIMAL(10,2),
    imagem VARCHAR(255)
);

INSERT INTO produtos (nome, descricao, preco, imagem) VALUES
('Zagonel Torneira Eletrônica Prima Touch', 'Preta Parede ou Bancada', 286.99, 'img/torneira zagonel.png'),
('Lustre Luminaria Pendente', 'Diamante Aramado Cobre', 25.99, 'img/lustre.png'),
('Lorenzetti Acqua Ultra', 'Duo preto rose gold 6,8kW', 722.99, 'img/chuveiro.png'),
('Caixa Padrão', 'Copel Cn1', 149.99, 'img/CaixaPadraoCN1.jpg'),
('Led Tubular', '18W 6500K', 9.99, 'img/LedTubular.png');
