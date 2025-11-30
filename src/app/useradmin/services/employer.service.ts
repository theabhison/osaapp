import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { map, Observable } from 'rxjs';
interface Company {
  companyName: string;
  website: string;
  companySize: string;
  yearEstablished: number;
  numberOfEmployees: number;
  socialMediaLinks: string;
  faxNumber: string;
  gstNumber: string;
  companyDescription: string;
}

interface UserData {
  id: string;
  email: string;
  password: string;
  confirmpassword: string;
  industryType: string;
  companyType: string;
  address: string;
  country: string;
  state: string;
  city: string;
  pinCode: string;
  contactNumber: string;
  contactPerson: string;
  termsAndConditions: boolean;
  aboutcompany: Company;
  previouscompany: Company[];
}
@Injectable({
  providedIn: 'root'
})
export class EmployerService {
  private baseUrl = 'http://localhost:3000/company';
  private userData: UserData = {
    id: '1506',
    email: 'User@gmail.com',
    password: 'zxcvbnm',
    confirmpassword: 'zxcvbnm',
    industryType: 'Manufacturing',
    companyType: 'private',
    address: 'Plot no 18, Pawanputra Nagar, Umred Road, Dighori',
    country: 'India',
    state: 'Maharashtra',
    city: 'Nagpur',
    pinCode: '440034',
    contactNumber: '7894561230',
    contactPerson: 'Abhishek Sanjay Sonwane',
    termsAndConditions: true,
    aboutcompany: {
      companyName: 'hem v m',
      website: 'www.hbv',
      companySize: '51-200',
      yearEstablished: 5151,
      numberOfEmployees: 15151,
      socialMediaLinks: '14564165',
      faxNumber: '',
      gstNumber: '',
      companyDescription: '',
    },
    previouscompany: [],
  };

  getUserData(): UserData {
    return this.userData;
  }

  addPreviousCompany(company: Company): void {
    this.userData.previouscompany.push(company);
  }

  constructor(private http: HttpClient) {}

  getCompanyDetails(): Observable<any> {
    return this.http.get<any>(this.baseUrl);
  }

  addCompanyDetails(company: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, company);
  }

  deleteCompanyData(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }

  updateEmployer(id: any, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  getEmployerById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  addCompanyDetailsFromForm(
    companyId: string,
    professionalDetails: any,
    aboutCompanyForm: FormGroup
  ): Observable<any> {
    if (aboutCompanyForm.valid) {
      const aboutCompanyData = aboutCompanyForm.value;

      const updatedCompanyData = {
        ...professionalDetails,
        aboutCompanydetails: [aboutCompanyData],
      };

      return this.updateEmployer(companyId, updatedCompanyData);
    } else {
      console.error('aboutCompanyForm is invalid.');
      return new Observable<any>();
    }
  }

  getMergedCompany(companyId: string): Observable<any> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      map((companyArray: any[]) => {
        const mergedCompany: any = {};

        for (const company of companyArray) {
          if (company.id === companyId) {
            Object.assign(mergedCompany, company);
          }
          if (company.aboutCompanydetails && company.id === companyId) {
            if (!mergedCompany.aboutCompany) {
              mergedCompany.aboutCompany = [];
            }
            mergedCompany.aboutCompany.push(...company.aboutCompanydetails);
          }
        }

        return mergedCompany;
      })
    );
  }

  updateMergedCompany(companyId: string, updatedCompany: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${companyId}`, updatedCompany);
  }

  addFormDetailsToCompany(company: any, formDetails: any): any {
    if (!company || typeof company !== 'object') {
      console.error('Invalid company object provided.');
      return null;
    }

    if (!Array.isArray(company.aboutcompany)) {
      company.aboutcompany = [];
    }

    company.aboutcompany.push(formDetails);
    return company;
  }

  getCompanyById(companyId: string): Observable<any> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      map((companyArray: any[]) => {
        return companyArray.find((company) => company.id === companyId);
      })
    );
  }

  getCompanyData(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  addAboutCompanyDetails(
    companyId: any,
    aboutCompanyData: any
  ): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${companyId}`, {
      professionalDetails: aboutCompanyData,
    });
  }

  addpackageDetails(
    companyId: any,
    aboutCompanyData: any
  ): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${companyId}`, {
      packageDetails: aboutCompanyData,
    });
  }

  addHireDetails(
    companyId: any,
    aboutCompanyData: any
  ): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${companyId}`, {
      hireDetails: aboutCompanyData,
    });
  }





  addPreviousCompaniesDetails(companyId: any, previousCompaniesData: any): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${companyId}`, {
      previouscompany: previousCompaniesData,
    });
  }


  updateCompany(companyId: any, companyData: any): Observable<any> {
        return this.http.put(`${this.baseUrl}/${companyId}`, companyData);
  }




  saveCompanyDetails(companyDetails: any): Observable<any> {
    const url = `${this.baseUrl}/company`; // Adjust the endpoint as needed
    return this.http.post(url, companyDetails);
  }

  savePreviousCompanies(previousCompanies: any[]): Observable<any> {
    const url = `${this.baseUrl}/previous-companies`; // Adjust the endpoint as needed
    return this.http.post(url, previousCompanies);
  }
}
