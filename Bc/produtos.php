<?php
$conn = new mysqli("localhost", "root", "", "mottin");
if ($conn->connect_error) {
    die("Conexão falhou: " . $conn->connect_error);
}

$result = $conn->query("SELECT * FROM produtos");
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>Mottin - Produtos</title>
<style>
.produto-horizontal { display:flex; margin-bottom:20px; border:1px solid #ccc; padding:10px; }
.img-produto-horizontal { width:150px; margin-right:20px; }
.link-vendedor { color:blue; text-decoration:underline; }
</style>
</head>
<body>
<h1>Produtos Mottin</h1>
<div class="produtos">
<?php
$whatsapp = "5511999999999"; // troque pelo número real
while ($row = $result->fetch_assoc()) {
    $mensagem = urlencode("Olá, tenho interesse no produto: ".$row['nome']." - ".$row['descricao']." (R$".$row['preco'].").");
    echo "
    <div class='produto-horizontal'>
        <img src='".$row['imagem']."' alt='".$row['nome']."' class='img-produto-horizontal'>
        <div class='info-produto'>
            <h2>".$row['nome']."</h2>
            <p class='descricao'>".$row['descricao']."</p>
            <p class='preco'>R$".$row['preco']."</p>
            <a href='https://wa.me/$whatsapp?text=$mensagem' class='link-vendedor' target='_blank'>Consultar com vendedor</a>
        </div>
    </div>
    ";
}
?>
</div>
</body>
</html>
