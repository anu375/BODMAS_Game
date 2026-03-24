<?php
include "db.php";

$score=$_POST['score'];

$sql="insert into scores (score) values ('$score')";

if($conn->query($sql)===TRUE){
    echo "Score saved successfully!";
}else{
    echo"Error:".$conn->error;
}

$conn->close();
?>