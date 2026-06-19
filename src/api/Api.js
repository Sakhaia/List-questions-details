const BASE_URL = import.meta.env.VITE_YEAHUB_BASE_API_URL;
const TOKEN = import.meta.env.VITE_YEAHUB_API_KEY;


export async function getPublicQuestions({ 
  page = 1, 
  limit = 10, 
  specializationId, 
  skills,
  rate,
  complexity,
  keywords,
 } = {}) {

  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  const addParam = (paramName, paramValue) => {
    if (paramValue) {
      queryParams.append(paramName, paramValue.toString());
    }
  };

  addParam('specializationId', specializationId);
  addParam('skills', skills);
  addParam('rate', rate);
  addParam('complexity', complexity);
  addParam('keywords', keywords);

  const baseUrl = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
  const url = `${baseUrl}/questions/public-questions?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication failed');
      }
      throw new Error(`Ошибка API: ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getSpecializations() {
  try {
    const url = `${BASE_URL}specializations`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Ошибка: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getSkills() {
  try {
    const url = `${BASE_URL}skills`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Ошибка: ${response.status}`)
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getQuestionById(id) {
  try {
    const url = `${BASE_URL}questions/public-questions/${id}`;
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
      },
    });
    if (!response.ok) {
      throw new Error(`Ошибка: ${response.status}`)
    }
    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error)
    return null;
  }
}