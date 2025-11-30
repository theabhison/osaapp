import { ChangeDetectionStrategy, Component, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CourseService } from '../../../services/course.service';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-courses',
  standalone: false,
  templateUrl: './add-courses.component.html',
  styleUrl: './add-courses.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCoursesComponent implements OnInit {
  frmMainCourse!: FormGroup;
  isSubmitting = false;
  courseDetail: any[] = [];
  selectedAvatar: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private mainCourseService: CourseService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    // this.imagePreview;


    this.mainCourseService.getCourses().subscribe(
      (data) => {
        this.courseDetail = data;
        console.log('Course Data:', data);
      },
      (error) => {
        console.error('Error fetching courses:', error);
        this.toastr.error('Failed to fetch course details.', 'Error');
      }
    );

    this.frmMainCourse = new FormGroup({
      courseTypeId: new FormControl('', Validators.required),
      courseSubTypeId: new FormControl('', Validators.required),
      courseName: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9 ]+$/),
      ]),
      courceDescribtion: new FormControl('', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(5000),
        Validators.pattern(/^[\s\S]*$/),
      ]),
      courseLink: new FormControl('', [
        Validators.pattern(
          /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
        ),
      ]),
      coursePrice: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/),
      ]),
      courseDiscount: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d+$/),
      ]),
      courseStartDate: new FormControl('', Validators.required),
      courseEndDate: new FormControl('', Validators.required),
      courseStartTime: new FormControl('', Validators.required),
      courseEndTime: new FormControl('', Validators.required),
      isActive  : new FormControl(false, [Validators.requiredTrue]),
      avatar: new FormControl('', Validators.required)


    });


  }

  onAvatarChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedAvatar = input.files[0];


      this.frmMainCourse.get('avatar')?.setValue(this.selectedAvatar.name);

      // Generate image preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        console.log( this.imagePreview);
      };
      reader.readAsDataURL(this.selectedAvatar);
    } else {
      this.selectedAvatar = null;
      this.imagePreview = null;
      this.frmMainCourse.get('avatar')?.setValue(null);
    }
  }



  // onAvatarChange(event: Event): void {
  //   const input = event.target as HTMLInputElement;
  //   if (input.files && input.files.length > 0) {
  //     this.selectedAvatar = input.files[0];
  //     console.log(this.selectedAvatar);
  //     this.frmMainCourse.get('avatar')?.setValue(this.selectedAvatar);
  //     console.log( this.frmMainCourse.get('avatar')?.setValue(this.selectedAvatar.name));

  //   }
  // }
  addCourse(): void {
    if (this.frmMainCourse.invalid) {
      this.toastr.warning(
        'Please fill in all required fields correctly.',
        'Warning'
      );
      return;
    }

    const courseData = this.frmMainCourse.value;

    this.isSubmitting = true;
    // courseData.append('avatar',this.selectedAvatar);

    this.mainCourseService.addCourseDetail(courseData).subscribe(
      (response) => {
        console.log('Course Data Added Successfully:', response);

        this.toastr.success('Course added successfully!', 'Success');
        this.isSubmitting = true;

        setTimeout(() => {
          this.frmMainCourse.reset();
          this.router.navigate(['useradmin/mainpanel/courses/view-course']);
        }, 2000);
      },
      (error) => {
        console.error('Error while adding course:', error);
        this.toastr.error('Failed to add course. Please try again.', 'Error');
        this.isSubmitting = false;
      }
    );
  }

  ngOnChanges(changes: SimpleChanges): void {

    this.imagePreview;
  }

}
