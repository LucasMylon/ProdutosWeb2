import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-cadastro',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {

  //injeção de dependência do HttpClient
  http = inject(HttpClient);

  //Signal para armazenar os dados do componente
  categorias = signal<any[]>([]);
  status = signal<any[]>([]);

  mensagem = signal<string>('');

  apiUrl = 'http://localhost:5260/api/v1';

  formCadastro = new FormGroup({
    nome : new FormControl('', [Validators.required]),
    preco : new FormControl('', [Validators.required]),
    quantidade : new FormControl('', [Validators.required]),
    categoria : new FormControl('', [Validators.required]),
    status : new FormControl('', [Validators.required])
  });

  //Função executada quando o componente é inicializado
  ngOnInit() {
      //Consultar as categorias no backend
      this.http.get<any[]>(this.apiUrl + "/enums/categorias")
        .subscribe(data => {
          this.categorias.set(data); //Atualiza o signal com os dados recebidos
        }); 
      //Consultar os status no backend
      this.http.get<any[]>(this.apiUrl + "/enums/status")
        .subscribe(data => {
          this.status.set(data); //Atualiza o signal com os dados recebidos
        });
  }

cadastrarProduto() {
    //Fazendo uma requisição POST para o backend com os dados do formulário
    this.http.post(this.apiUrl + "/produtos", this.formCadastro.value)
      .subscribe({
        next: (data: any) => {
          this.mensagem.set(data.mensagem); //Exibe a mensagem de sucesso retornada pelo backend
          this.formCadastro.reset(); //Limpa o formulário após o cadastro
        },
        error: (error) => {
          this.mensagem.set("Erro ao cadastrar produto: " + error.message); 
        }
      });
    }
}
