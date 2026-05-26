    function press(num){
      document.getElementById("display").value += num
    }

    function equal(){
      document.getElementById("display").value =
      eval(document.getElementById("display").value)
    }

    function clearBox(){
      document.getElementById("display").value = ""
    }
