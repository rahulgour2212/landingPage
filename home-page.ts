import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-home-page',
 imports: [CommonModule, RouterLink,FormsModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
/*
export class HomePage {
 rooms = [
  {
    title: 'Luxury Suite',
    description: 'Spacious suite with king-size bed, premium linen, and sea view.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80'
  },
 {
    title: 'Budget Room',
    description: 'Affordable stay with basic amenities, perfect for budget travelers.',
   image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Executive Deluxe',
    description: 'Perfect for business travelers with workspace, fast WiFi, and comfort.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'
  }
];


}*/
export class HomePage{

   rooms = [
  {
    title: 'Luxury Suite',
    description: 'Spacious suite with king-size bed, premium linen, and sea view.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80'
  },
 {
    title: 'Budget Room',
    description: 'Affordable stay with basic amenities, perfect for budget travelers.',
   image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Executive Deluxe',
    description: 'Perfect for business travelers with workspace, fast WiFi, and comfort.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'
  }
];
 searchData = {
    checkInDate: '',
    checkOutDate: '',
    roomType: '',
    adults: 1,
    children: 0
  };

  constructor(private http: HttpClient) {}

  onSearch() {
    this.http.post('http://localhost:8080/api/rooms/search', this.searchData)
      .subscribe(response => {
        console.log('Available rooms:', response);
        // handle/display available rooms
      }, error => {
        console.error('Search failed', error);
      });
  }
}




