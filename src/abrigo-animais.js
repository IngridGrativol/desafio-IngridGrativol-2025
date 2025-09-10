class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
  }

  contemNaOrdem(listaPessoa, listaAnimal) {
    let idx = 0;
    for (let item of listaPessoa) {
      if (item === listaAnimal[idx]) {
        idx++;
        if (idx === listaAnimal.length) return true;
      }
    }
    return false;
  }

	AdoptLoco(listaPessoa, brinquedosLoco, adotados) {
		const tembrinquedos = brinquedosLoco.every((x) => listaPessoa.includes(x));
		return tembrinquedos && adotados > 1;
	}

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      let pessoas = [brinquedosPessoa1.split(','), brinquedosPessoa2.split(',')];
      let ordem = ordemAnimais.split(',');

      // verifica se animais existem
      for (let nome of ordem) {
        if (!this.animais[nome]) {
          return { erro: 'Animal inválido' };
        }
      }

      let adoptCount = [0, 0];
      let resultado = [];

      for (let nome of ordem) {
        let animal = this.animais[nome];
        let pessoasPode = [false, false]; 

        if (nome === 'Loco') {
         pessoasPode[0] = this.AdoptLoco(pessoas[0], animal.brinquedos, adoptCount[0]);
         pessoasPode[1] = this.AdoptLoco(pessoas[1], animal.brinquedos, adoptCount[1]);
        } else {
          
          pessoasPode[0] = this.contemNaOrdem(pessoas[0], animal.brinquedos);
          pessoasPode[1] = this.contemNaOrdem(pessoas[1], animal.brinquedos);
        }

        let destino = 'abrigo';
        if (pessoasPode[0] && pessoasPode[1]) {
          destino = 'abrigo'; // se os dois podem → abrigo
        } else {
          for (let i = 0; i < pessoasPode.length; i++) {
            if (pessoasPode[i] && adoptCount[i] < 3) {
              destino = 'pessoa ' + (i + 1);
             adoptCount[i]++;
              break;
            }
          }
        }

        resultado.push(nome + ' - ' + destino);
      }

      return { lista: resultado.sort() };
    } catch (e) {
      return { erro: 'Erro inesperado' };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
