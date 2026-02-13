import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

interface Heart {
  left: number;
  duration: number;
}

interface Petal {
  left: number;
  duration: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit, OnDestroy {
  step = 0;
  petals: Petal[] = [];

  private petalSub!: Subscription;

  // 📸 Photos
  photos: string[] = ['photo1.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg', 'photo5.jpg'];
  currentPhoto = this.photos[0];
  index = 0;

  // 😜 NO button movement
  noBtnX = 0;
  noBtnY = 0;

  // ❤️ Hearts
  hearts: Heart[] = [];

  private slideSub!: Subscription;
  private heartSub!: Subscription;

  fullText: string = `Shivika…

I may not be perfect,
but my love for you is true, deep, and forever. ❤️

I promise to stand beside you in every moment of life,
to protect your smile,
and to love you more with every passing day.

You are my today, my tomorrow, and my always.

Forever yours,
Ashutosh ❤️`;
  @ViewChild('bgMusic') bgMusic!: ElementRef<HTMLAudioElement>;

  displayedText = '';
  private typingIndex = 0;
  private typingInterval: any;
  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // ✅ Auto slideshow (now ALWAYS updates UI)
    this.slideSub = interval(1500).subscribe(() => {
      this.index = (this.index + 1) % this.photos.length;
      this.currentPhoto = this.photos[this.index];

      this.cdr.detectChanges(); // ⭐ force UI refresh
    });
  }

  unmute(audio: HTMLAudioElement) {
    audio.muted = false;
    audio.play().catch(() => {});
  }

  ngOnDestroy() {
    this.slideSub?.unsubscribe();
    this.heartSub?.unsubscribe();
  }

  next() {
    this.step = 1;
  }

  moveNo() {
    this.noBtnX = Math.random() * 200 - 100;
    this.noBtnY = Math.random() * 100 - 50;
  }

  sayYes() {
    this.step = 2;
    this.startTyping();
    this.startPetals();

    // ❤️ floating hearts animation
    this.heartSub = interval(200).subscribe(() => {
      this.hearts.push({
        left: Math.random() * 100,
        duration: 3 + Math.random() * 2,
      });

      setTimeout(() => this.hearts.shift(), 5000);

      this.cdr.detectChanges();
    });
  }

  goBack() {
    this.step = 1;
  }

  startTyping() {
    this.displayedText = '';
    this.typingIndex = 0;

    clearInterval(this.typingInterval);

    this.typingInterval = setInterval(() => {
      if (this.typingIndex < this.fullText.length) {
        this.displayedText += this.fullText.charAt(this.typingIndex);
        this.typingIndex++;
      } else {
        clearInterval(this.typingInterval);
      }
      this.cdr.detectChanges();
    }, 40);
  }

  /* 🌹 falling petals */
  startPetals() {
    this.petalSub = interval(300).subscribe(() => {
      this.petals.push({
        left: Math.random() * 100,
        duration: 4 + Math.random() * 3,
      });

      setTimeout(() => this.petals.shift(), 7000);
      this.cdr.detectChanges();
    });
  }
}
