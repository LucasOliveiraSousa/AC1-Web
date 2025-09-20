import { Component } from '@angular/core';
import { News } from './news.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  newsList: News[] = [
    {
      title: 'Descoberta Científica Revoluciona Energia',
      author: 'Maria Silva',
      date: new Date('2025-09-10'),
      content: 'Cientistas brasileiros desenvolveram uma nova fonte limpa e sustentável de energia.',
      likes: 0,
      comments: [],
      newComment: ''
    },
    {
      title: 'Novo Filme Nacional Conquista Prêmios',
      author: 'João Souza',
      date: new Date('2025-09-15'),
      content: 'Produção independente leva 3 troféus em festival internacional de cinema.',
      likes: 0,
      comments: [],
      newComment: ''
    },
    {
      title: 'Tecnologia 6G começa a ser testada',
      author: 'Ana Costa',
      date: new Date('2025-09-18'),
      content: 'Empresas iniciam testes com a próxima geração de redes móveis no Brasil.',
      likes: 0,
      comments: [],
      newComment: ''
    }
  ];

  like(news: News) {
    news.likes++;
  }

  addComment(news: News) {
    if (news.newComment && news.newComment.trim()) {
      news.comments.push({
        author: 'Anônimo',
        content: news.newComment,
        date: new Date()
      });
      news.newComment = '';
    }
  }
}